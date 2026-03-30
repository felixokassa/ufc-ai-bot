import { createClient } from '@supabase/supabase-js';
import axios from 'axios';
import * as cheerio from 'cheerio';

// 1. Configuration de la connexion
const supabaseUrl = 'https://sikqsluctkcbtmbaxrpx.supabase.co';
const serviceRoleKey = 'sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6';

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function runGlobalFightsScraper() {
    try {
        console.log("🔗 Connexion à Supabase établie (Mode Service Role)...");

        // --- SECTION PAGINATION : RÉCUPÉRER TOUS LES COMBATTANTS ---
        let allFighters = [];
        let from = 0;
        let to = 999;
        let hasMore = true;

        console.log("📥 Chargement de la liste complète des combattants (patience)...");

        while (hasMore) {
            const { data, error } = await supabase
                .from('fighters')
                .select('id, first_name, last_name, source_url')
                .range(from, to)
                .order('id', { ascending: true });

            if (error) throw error;

            if (data && data.length > 0) {
                allFighters = allFighters.concat(data);
                console.log(`📑 Reçu : ${allFighters.length} combattants...`);
                
                if (data.length < 1000) {
                    hasMore = false;
                } else {
                    from += 1000;
                    to += 1000;
                }
            } else {
                hasMore = false;
            }
        }
        // -----------------------------------------------------------

        console.log(`\n🚀 Démarrage du scraping pour ${allFighters.length} combattants.\n`);

        for (let i = 0; i < allFighters.length; i++) {
            const fighter = allFighters[i];
            const fullName = `${fighter.first_name} ${fighter.last_name}`;
            
            if (!fighter.source_url) {
                console.log(`[${i + 1}/${allFighters.length}] ⏭️ Ignoré : ${fullName} (Pas d'URL)`);
                continue;
            }

            console.log(`[${i + 1}/${allFighters.length}] 🔎 Scraping : ${fullName}...`);

            try {
                const { data } = await axios.get(fighter.source_url, {
                    headers: { 'User-Agent': 'Mozilla/5.0' }
                });
                const $ = cheerio.load(data);
                const fightsToInsert = [];

                $('.b-fight-details__table-row').each((index, el) => {
                    // On ignore l'en-tête du tableau
                    if (index === 0 || $(el).hasClass('b-fight-details__table-row_type_head')) return;

                    const cells = $(el).find('td');
                    
                    // Extraction des informations
                    const result = $(cells[0]).find('i').first().text().trim();
                    const eventName = $(cells[6]).find('a').text().trim();
                    const fightUrl = $(cells[0]).find('a').attr('href');

                    if (fightUrl) {
                        fightsToInsert.push({
                            fighter_a_id: fighter.id,
                            event_name: eventName,
                            result: result,
                            source_url: fightUrl
                        });
                    }
                });

                if (fightsToInsert.length > 0) {
                    // Upsert pour éviter les doublons sur source_url
                    const { error: iError } = await supabase
                        .from('fights')
                        .upsert(fightsToInsert, { onConflict: 'source_url' });

                    if (iError) {
                        console.error(`❌ Erreur Supabase pour ${fullName}:`, iError.message);
                    } else {
                        console.log(`✅ ${fightsToInsert.length} combats synchronisés.`);
                    }
                }

                // Pause de 800ms pour ne pas saturer le site source
                await new Promise(resolve => setTimeout(resolve, 800));

            } catch (err) {
                console.error(`⚠️ Erreur réseau sur ${fullName}:`, err.message);
            }
        }

        console.log("\n🏁 Terminé ! Ta base 'fights' est totalement à jour.");

    } catch (error) {
        console.error("❌ Erreur générale :", error.message);
    }
}

runGlobalFightsScraper();