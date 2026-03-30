import { createClient } from '@supabase/supabase-js';
import axios from 'axios';
import * as cheerio from 'cheerio';

const SUPABASE_URL = 'https://sikqsluctkcbtmbaxrpx.supabase.co';
const SUPABASE_KEY = 'sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6'; 
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function scrapeEverything() {
    console.log("🚀 Lancement du Scraping Intégral...");

    const { data: fighters, error } = await supabase
        .from('fighters') 
        .select('*')
        .limit(50); 

    if (error) return console.error("❌ Erreur Supabase:", error.message);

    for (const f of fighters) {
        try {
            console.log(`\n--- Scraping de : ${f.name} ---`);
            const { data } = await axios.get(f.url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
            const $ = cheerio.load(data);

            const s = {}; // Objet pour stocker nos stats temporairement

            // 1. Extraction du bloc "Fiche Physique" (Haut de page)
            $('.b-list__box-list-item').each((i, el) => {
                const text = $(el).text().replace(/\s+/g, ' ').trim();
                if (text.includes('Height:')) s.height = text.replace('Height:', '').trim();
                if (text.includes('Weight:')) s.weight = text.replace('Weight:', '').trim();
                if (text.includes('Reach:')) s.reach = text.replace('Reach:', '').trim();
                if (text.includes('STANCE:')) s.stance = text.replace('STANCE:', '').trim();
                if (text.includes('DOB:')) s.dob = text.replace('DOB:', '').trim();
            });

            // 2. Extraction des statistiques techniques (Milieu de page)
            // On cible les colonnes de stats spécifiques d'UFC Stats
            $('.b-list__info-box-left .b-list__box-list-item').each((i, el) => {
                const text = $(el).text().replace(/\s+/g, ' ').trim();
                if (text.includes('SLpM:')) s.slpm = text.replace('SLpM:', '').trim();
                if (text.includes('Str. Acc.:')) s.str_acc = text.replace('Str. Acc.:', '').trim();
                if (text.includes('SApM:')) s.sapm = text.replace('SApM:', '').trim();
                if (text.includes('Str. Def:')) s.str_def = text.replace('Str. Def:', '').trim();
            });

            $('.b-list__info-box-right .b-list__box-list-item').each((i, el) => {
                const text = $(el).text().replace(/\s+/g, ' ').trim();
                if (text.includes('TD Avg.:')) s.td_avg = text.replace('TD Avg.:', '').trim();
                if (text.includes('TD Acc.:')) s.td_acc = text.replace('TD Acc.:', '').trim();
                if (text.includes('TD Def.:')) s.td_def = text.replace('TD Def.:', '').trim();
                if (text.includes('Sub. Avg.:')) s.sub_avg = text.replace('Sub. Avg.:', '').trim();
            });

            console.log(`📊 Stats extraites pour ${f.name}:`, s);

            // 3. Mise à jour de TOUTES les colonnes dans Supabase
            const { error: upErr } = await supabase
                .from('fighters')
                .update({ 
                    height: s.height,
                    weight: s.weight,
                    reach: s.reach,
                    stance: s.stance,
                    dob: s.dob,
                    slpm: s.slpm,
                    str_acc: s.str_acc,
                    sapm: s.sapm,
                    str_def: s.str_def,
                    td_avg: s.td_avg,
                    td_acc: s.td_acc,
                    td_def: s.td_def,
                    sub_avg: s.sub_avg,
                    last_update: new Date().toISOString()
                })
                .eq('url', f.url);

            if (upErr) console.error(`❌ Erreur Update ${f.name}:`, upErr.message);
            else console.log(`✅ Données complètes enregistrées.`);

            await new Promise(res => setTimeout(res, 1500));

        } catch (err) {
            console.error(`⚠️ Erreur sur ${f.name}:`, err.message);
        }
    }
}

scrapeEverything();