import pandas as pd
import joblib
from supabase import create_client
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

def train_ufc_model():
    url = "https://sikqsluctkcbtmbaxrpx.supabase.co"
    key = "sb_secret_Es5rMMwRukmwa76vU8Tx3g_4HjV4OZ6"
    
    print("Connexion a Supabase...")
    try:
        supabase = create_client(url, key)
    except Exception as e:
        print(f"Erreur de connexion : {e}")
        return

    print("Extraction des combats...")
    try:
        response = supabase.table("training_data").select("*").execute()
        df = pd.DataFrame(response.data)
    except Exception as e:
        print(f"Erreur de recuperation : {e}")
        return

    if df.empty:
        print("La vue est vide !")
        return

    features = [
        'a_height', 'a_reach', 'a_avg_sig_str', 'a_avg_td', 'a_avg_ctrl', 'a_avg_sig_str_pct',
        'b_height', 'b_reach', 'b_avg_sig_str', 'b_avg_td', 'b_avg_ctrl', 'b_avg_sig_str_pct'
    ]
    
    for col in features:
        df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)
    
    df['winner_is_a'] = pd.to_numeric(df['winner_is_a'], errors='coerce').fillna(0)

    X = df[features]
    y = df['winner_is_a']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Entrainement de l'IA...")
    model = RandomForestClassifier(n_estimators=200, max_depth=10, random_state=42)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print("\n" + "="*30)
    print(f"PRECISION : {accuracy:.2%}")
    print("="*30)

    joblib.dump(model, 'ufc_model.pkl')
    print("\nModele sauvegarde : ufc_model.pkl")

if __name__ == "__main__":
    train_ufc_model()