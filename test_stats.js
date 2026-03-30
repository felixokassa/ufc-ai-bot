import axios from 'axios';
import * as cheerio from 'cheerio';

async function testFightsExtraction(url) {
    try {
        console.log(`\n--- 🥊 Test d'extraction : Alex Pereira ---\n`);
        
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const $ = cheerio.load(response.data);
        const fights = [];

        $('.b-fight-details__table-row').each((i, el) => {
            if (i === 0 || $(el).hasClass('b-fight-details__table-row_type_head')) return;

            const cells = $(el).find('td');
            
            // On récupère le texte des colonnes
            const result = $(cells[0]).find('i i').text().trim() || $(cells[0]).text().trim();
            const opponent = $(cells[1]).find('a').first().text().trim();
            const event = $(cells[6]).find('a').text().trim();
            const method = $(cells[7]).find('p').first().text().trim();
            const round = $(cells[8]).find('p').text().trim();
            const fightUrl = $(cells[0]).find('a').attr('href');

            if (opponent) {
                fights.push({ 
                    Résultat: result, 
                    Adversaire: opponent, 
                    Événement: event, 
                    Méthode: method, 
                    Round: round,
                    URL_Combat: fightUrl
                });
            }
        });

        if (fights.length > 0) {
            console.table(fights);
            console.log(`\n✅ Succès : ${fights.length} combats trouvés pour BSD.`);
        } else {
            console.log("⚠️ Aucun combat trouvé. Vérifie les sélecteurs.");
        }

    } catch (error) {
        console.error("❌ Erreur :", error.message);
    }
}

// L'URL de Benoît Saint Denis que tu as fournie
const targetUrl = 'http://ufcstats.com/fighter-details/e5549c82bfb5582d';
testFightsExtraction(targetUrl);