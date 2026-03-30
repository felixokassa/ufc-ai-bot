import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = 'https://sikqsluctkcbtmbaxrpx.supabase.co';
const serviceRoleKey = 'sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6'; // TA CLÉ SERVICE_ROLE

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function exportData() {
    console.log("📡 Récupération des données en cours...");

    // On récupère tout de la table fights
    const { data, error } = await supabase
        .from('fights')
        .select('*');

    if (error) {
        console.error("❌ Erreur :", error.message);
        return;
    }

    // On écrit le résultat dans un fichier JSON
    fs.writeFileSync('fights_export.json', JSON.stringify(data, null, 2));
    
    console.log(`✅ Succès ! ${data.length} combats exportés dans 'fights_export.json'.`);
}

exportData();