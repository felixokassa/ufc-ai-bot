import { createClient } from '@supabase/supabase-js';
import axios from 'axios';
import * as cheerio from 'cheerio';

const supabaseUrl = 'https://sikqsluctkcbtmbaxrpx.supabase.co';
const serviceRoleKey = 'sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6';
const supabase = createClient(supabaseUrl, serviceRoleKey);

async function scrapeAllLegacyEvents() {
    try {
        console.log("🔗 Récupération de l'historique global (UFC, Strikeforce, DWCS)...");
        
        const { data } = await axios.get('http://ufcstats.com/statistics/events/completed?page=all', {
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });

        const $ = cheerio.load(data);
        const eventsToInsert = [];

        $('.b-statistics__table-row').each((i, el) => {
            if (i === 0 || $(el).hasClass('b-statistics__table-row_type_head')) return;

            // On cible n'importe quel lien dans la première colonne (le nom de l'event)
            const link = $(el).find('td').first().find('a');
            const name = link.text().trim();
            const url = link.attr('href');

            // On extrait la date proprement (souvent dans la classe b-statistics__date)
            const dateStr = $(el).find('.b-statistics__date').text().trim() || $(el).find('td').eq(1).text().trim();
            
            // On extrait la localisation (dernière colonne)
            const location = $(el).find('td').last().text().replace(/\s+/g, ' ').trim();

            if (name && url) {
                const dateObj = new Date(dateStr);
                const formattedDate = !isNaN(dateObj.getTime()) ? dateObj.toISOString().split('T')[0] : null;

                // Détection de l'organisation
                let org = 'UFC';
                if (name.toLowerCase().includes('strikeforce')) org = 'Strikeforce';
                if (name.toLowerCase().includes('wec')) org = 'WEC';
                if (name.toLowerCase().includes('contender')) org = 'DWCS';

                eventsToInsert.push({
                    event_name: name,
                    date: formattedDate,
                    location: location,
                    source_url: url,
                    organization: org
                });
            }
        });

        console.log(`🚀 Insertion de ${eventsToInsert.length} événements dans Supabase...`);

        const { error } = await supabase.from('events').insert(eventsToInsert);

        if (error) {
            console.error("❌ Erreur :", error.message);
        } else {
            console.log("✅ Table 'events' reconstruite avec succès (UFC + Strikeforce + DWCS) !");
        }

    } catch (error) {
        console.error("❌ Erreur réseau :", error.message);
    }
}

scrapeAllLegacyEvents();