import requests
from bs4 import BeautifulSoup
import pandas as pd
from supabase import create_client

# 1. Configuration (Tes accès)
URL = "https://sikqsluctkcbtmbaxrpx.supabase.co"
KEY = "sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6"
supabase = create_client(URL, KEY)

def run_fighter_bot():
    print("🤖 Robot en marche : Scan des combattants...")
    
    # URL de l'index alphabétique des combattants (on peut boucler sur a, b, c...)
    # Ici, on teste sur la lettre 'p' pour Prochazka par exemple
    target_url = "http://ufcstats.com/statistics/fighters?char=p&page=all"
    
    try:
        response = requests.get(target_url)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # On récupère les lignes du tableau
        rows = soup.find_all('tr', class_='b-statistics__table-row')[1:] # On saute l'en-tête
        
        new_fighters = []
        for row in rows:
            cols = row.find_all('td')
            if len(cols) < 5: continue
            
            f_name = cols[0].text.strip()
            l_name = cols[1].text.strip()
            full_name = f"{f_name} {l_name}"
            
            # Nettoyage des stats physiques
            height = cols[3].text.strip().replace("'", "").replace('"', "")
            reach = cols[4].text.strip().replace('"', "")
            
            # On prépare la donnée pour Supabase
            new_fighters.append({
                "full_name": full_name,
                "height_cm": float(height) * 2.54 if height != "--" else None, # Conversion inch vers cm
                "reach_cm": float(reach) * 2.54 if reach != "--" else None,
                "source_id": f"{full_name.lower().replace(' ', '_')}" # ID unique pour le ON CONFLICT
            })

        print(f"📦 {len(new_fighters)} combattants trouvés. Envoi vers Supabase...")
        
        # L'envoi avec sécurité anti-doublon
        for fighter in new_fighters:
            # On utilise .upsert() qui gère le "ON CONFLICT DO NOTHING" automatiquement
            # si on définit une contrainte d'unicité sur source_id
            supabase.table("fighters").upsert(fighter, on_conflict="source_id").execute()

        print("✅ Base de données mise à jour par le robot.")

    except Exception as e:
        print(f"❌ Erreur robot : {e}")

if __name__ == "__main__":
    run_fighter_bot()