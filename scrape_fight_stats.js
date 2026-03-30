import { createClient } from '@supabase/supabase-js';
import axios from 'axios';
import * as cheerio from 'cheerio';

const supabase = createClient('https://sikqsluctkcbtmbaxrpx.supabase.co', 'sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6');

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const parseFraction = (str) => {
    if (!str || !str.includes('of')) return [0, 0];
    const parts = str.split('of').map(s => parseInt(s.trim()));
    return parts.length === 2 ? parts : [0, 0];
};

const parseTime = (str) => {
    if (!str || str === '--' || !str.includes(':')) return 0;
    const [min, sec] = str.split(':').map(Number);
    return (min * 60) + (sec || 0);
};

async function runBulldozer() {
    let continued = true;

    while (continued) {
        console.log("🚀 Récupération d'une nouvelle salve de 100 combats...");

        // On cherche les combats qui n'ont pas d'entrée dans fight_stats
        // On utilise une jointure pour filtrer directement côté serveur
        const { data: fights, error } = await supabase
            .from('fights')
            .select(`
                id, 
                source_url, 
                fighter_a_id, 
                fighter_b_id
            `)
            // Ce filtre magique ne prend que les combats SANS stats
            .not('id', 'in', supabase.from('fight_stats').select('fight_id'))
            .limit(100);

        if (error || !fights || fights.length === 0) {
            console.log("✅ Terminé ! Plus aucun combat à scraper.");
            continued = false;
            break;
        }

        for (const fight of fights) {
            try {
                // Nettoyage de l'URL ($ ou espaces)
                const cleanUrl = fight.source_url.trim().split('$')[0];
                console.log(`🔎 Scraping : ${cleanUrl}`);

                const { data } = await axios.get(cleanUrl, { 
                    headers: { 'User-Agent': 'Mozilla/5.0' },
                    timeout: 10000 
                });
                
                const $ = cheerio.load(data);
                const statsToInsert = [];
                const sections = $('.b-fight-details__section');
                
                const totalsTable = sections.filter((i, el) => $(el).find('.b-fight-details__section-title').text().includes('Totals'));
                const sigStrTable = sections.filter((i, el) => $(el).find('.b-fight-details__section-title').text().includes('Significant Strikes'));

                if (totalsTable.find('.b-fight-details__table-row').length < 2) {
                    // On insère quand même une ligne vide (round -1) pour marquer qu'on a checké ce combat
                    // et ne plus revenir dessus (évite de boucler à l'infini sur les vieux combats)
                    await supabase.from('fight_stats').insert([{ fight_id: fight.id, round: -1 }]);
                    console.warn(`⚠️ Combat vide (vieux), marqué pour ne plus y revenir.`);
                    continue;
                }

                const totalsRows = totalsTable.find('.b-fight-details__table-row').last();
                const sigStrRows = sigStrTable.find('.b-fight-details__table-row').last();

                for (let i = 0; i < 2; i++) {
                    const fId = i === 0 ? fight.fighter_a_id : fight.fighter_b_id;
                    const tCols = totalsRows.find('.b-fight-details__table-col');
                    const sCols = sigStrRows.find('.b-fight-details__table-col');

                    const [sigL, sigA] = parseFraction(tCols.eq(2).find('p').eq(i).text().trim());
                    const [totL, totA] = parseFraction(tCols.eq(4).find('p').eq(i).text().trim());
                    const [tdL, tdA] = parseFraction(tCols.eq(5).find('p').eq(i).text().trim());
                    const [headL, headA] = parseFraction(sCols.eq(3).find('p').eq(i).text().trim());
                    const [bodyL, bodyA] = parseFraction(sCols.eq(4).find('p').eq(i).text().trim());
                    const [legL, legA] = parseFraction(sCols.eq(5).find('p').eq(i).text().trim());
                    const [distL, distA] = parseFraction(sCols.eq(6).find('p').eq(i).text().trim());
                    const [clinchL, clinchA] = parseFraction(sCols.eq(7).find('p').eq(i).text().trim());
                    const [groundL, groundA] = parseFraction(sCols.eq(8).find('p').eq(i).text().trim());

                    statsToInsert.push({
                        fight_id: fight.id,
                        fighter_id: fId,
                        round: 0,
                        kd: parseInt(tCols.eq(1).find('p').eq(i).text().trim()) || 0,
                        sig_str_landed: sigL, sig_str_att: sigA,
                        total_str_landed: totL, total_str_att: totA,
                        td_landed: tdL, td_att: tdA,
                        sub_att: parseInt(tCols.eq(7).find('p').eq(i).text().trim()) || 0,
                        rev: parseInt(tCols.eq(8).find('p').eq(i).text().trim()) || 0,
                        ctrl_time_seconds: parseTime(tCols.eq(9).find('p').eq(i).text().trim()),
                        head_landed: headL, head_att: headA,
                        body_landed: bodyL, body_att: bodyA,
                        leg_landed: legL, leg_att: legA,
                        distance_landed: distL, distance_att: distA,
                        clinch_landed: clinchL, clinch_att: clinchA,
                        ground_landed: groundL, ground_att: groundA
                    });
                }

                await supabase.from('fight_stats').insert(statsToInsert);
                console.log(`✅ OK`);
                await sleep(800); // Petite pause pour pas se faire ban

            } catch (err) {
                console.error(`❌ Erreur : ${err.message}`);
                if (err.response?.status === 500) await sleep(5000);
            }
        }
    }
}

runBulldozer();