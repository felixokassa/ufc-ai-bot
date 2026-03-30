import axios from 'axios';
import * as cheerio from 'cheerio';
import { createClient } from '@supabase/supabase-js';

// --- CONFIGURATION ---
const supabaseUrl = 'https://sikqsluctkcbtmbaxrpx.supabase.co'; 
// REMPLACEMENT : Utilise ta clé "service_role" (celle qui commence par eyJ...)
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpa3FzbHVjdGtjYnRtYmF4cnB4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIzMDAxODMsImV4cCI6MjA4Nzg3NjE4M30.ViLqN64rPqmmC7Gw1CJX0LU7y6hvY2kOTfSKPI-bU9g'; 

const supabase = createClient(supabaseUrl, supabaseKey);

// --- UTILITAIRES DE CONVERSION ---
const parseHeight = (h) => {
    const match = h.match(/(\d+)'\s*(\d+)"/);
    if (!match) return null;
    return Math.round((parseInt(match[1]) * 30.48 + parseInt(match[2]) * 2.54) * 100) / 100;
};

const parseWeight = (w) => {
    const val = parseFloat(w);
    return val ? Math.round(val * 0.453592 * 100) / 100 : null;
};

const parseReach = (r) => {
    const val = parseFloat(r);
    return val ? Math.round(val * 2.54 * 100) / 100 : null;
};

// --- SCRAPER UN COMBATTANT ---
async function scrapeFighterPage(url) {
    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);

        // 1. Extraction du nom complet pour l'affichage et le calcul du slug
        const fullNameStr = $('.b-content__title-highlight').text().trim();
        const nickname = $('.b-content__Nickname').text().trim() || null;
        
        const nameParts = fullNameStr.split(' ');
        const firstName = nameParts[0];
        const lastName = nameParts.slice(1).join(' ');

        // 2. Extraction des Stats (HT, WT, Reach, Stance)
        const stats = {};
        $('.b-list__box-list-item').each((i, el) => {
            const text = $(el).text().replace(/\s+/g, ' ').trim();
            if (text.includes(':')) {
                const parts = text.split(':');
                stats[parts[0].trim()] = parts[1] ? parts[1].trim() : '';
            }
        });

        const recordRaw = $('.b-content__title-record').text().replace('Record:', '').trim(); 

        // 3. MAPPING VERS TES COLONNES (SANS full_name car généré par SQL)
        const fighterData = {
            first_name: firstName,
            last_name: lastName,
            // full_name est géré automatiquement par ta DB, on ne l'envoie pas
            nickname: nickname,
            slug: `${firstName}-${lastName}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '-'),
            height_cm: parseHeight(stats['HT.'] || ''),
            weight_kg: parseWeight(stats['WT.'] || ''),
            reach_cm: parseReach(stats['Reach:'] || ''),
            stance: stats['STANCE:'] || 'Orthodox',
            record: { raw: recordRaw },
            performance: stats['Belt'] ? { has_belt: true } : {}, 
            source_url: url,
            source_id: url.split('/').pop(),
            updated_at: new Date()
        };

        // 4. UPSERT
        const { error } = await supabase
            .from('fighters')
            .upsert(fighterData, { onConflict: 'first_name, last_name' });

        if (error) {
            console.error(`⚠️ Erreur pour ${fullNameStr}:`, error.message);
        } else {
            console.log(`✅ ${fullNameStr} synchronisé.`);
        }

    } catch (err) {
        console.error(`❌ Erreur sur ${url}:`, err.message);
    }
}

// --- BOUCLE ALPHABÉTIQUE ---
async function runFullScraper() {
    const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
    for (const char of alphabet) {
        console.log(`\n--- LETTRE ${char.toUpperCase()} ---`);
        const listUrl = `http://ufcstats.com/statistics/fighters?char=${char}&page=all`;
        
        try {
            const { data } = await axios.get(listUrl);
            const $ = cheerio.load(data);
            const links = [];

            $('.b-statistics__table-row a.b-link_style_black').each((i, el) => {
                const link = $(el).attr('href');
                if (link && !links.includes(link)) links.push(link);
            });

            console.log(`🔍 ${links.length} combattants trouvés.`);

            for (const link of links) {
                await scrapeFighterPage(link);
                await new Promise(r => setTimeout(r, 800)); // Pause de sécurité
            }
        } catch (err) {
            console.error(`Erreur sur la lettre ${char}:`, err.message);
        }
    }
    console.log("\n🏁 Scraping terminé !");
}

runFullScraper();