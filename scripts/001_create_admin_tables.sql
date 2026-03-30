-- Fighters table with ELO ratings
CREATE TABLE IF NOT EXISTS public.fighters (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  nickname TEXT,
  country TEXT NOT NULL DEFAULT 'USA',
  weight_class TEXT NOT NULL,
  league TEXT NOT NULL DEFAULT 'UFC',
  league_color TEXT NOT NULL DEFAULT '#C8102E',
  elo_rating INTEGER NOT NULL DEFAULT 1500,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  draws INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Fights table for events
CREATE TABLE IF NOT EXISTS public.fights (
  id SERIAL PRIMARY KEY,
  event_name TEXT NOT NULL,
  fighter_a_id INTEGER NOT NULL REFERENCES public.fighters(id),
  fighter_b_id INTEGER NOT NULL REFERENCES public.fighters(id),
  weight_class TEXT NOT NULL,
  scheduled_rounds INTEGER NOT NULL DEFAULT 3,
  winner_id INTEGER REFERENCES public.fighters(id),
  method TEXT,
  round_ended INTEGER,
  elo_change INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'scheduled',
  fight_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Disable RLS for admin operations (this is an internal admin tool)
ALTER TABLE public.fighters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fights ENABLE ROW LEVEL SECURITY;

-- Allow all operations with anon key for this admin panel
CREATE POLICY "Allow all fighter reads" ON public.fighters FOR SELECT USING (true);
CREATE POLICY "Allow all fighter inserts" ON public.fighters FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all fighter updates" ON public.fighters FOR UPDATE USING (true);

CREATE POLICY "Allow all fight reads" ON public.fights FOR SELECT USING (true);
CREATE POLICY "Allow all fight inserts" ON public.fights FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all fight updates" ON public.fights FOR UPDATE USING (true);

-- Seed fighters from existing data
INSERT INTO public.fighters (id, name, nickname, country, weight_class, league, league_color, elo_rating, wins, losses, draws) VALUES
  (1, 'Islam Makhachev', 'The Eagles Student', 'RUS', 'Lightweight', 'UFC', '#C8102E', 1820, 26, 1, 0),
  (2, 'Alexander Volkanovski', 'The Great', 'AUS', 'Featherweight', 'UFC', '#C8102E', 1710, 26, 4, 0),
  (3, 'Ilia Topuria', 'El Matador', 'ESP', 'Featherweight', 'UFC', '#C8102E', 1790, 16, 0, 0),
  (4, 'Jon Jones', 'Bones', 'USA', 'Heavyweight', 'UFC', '#C8102E', 1850, 27, 1, 0),
  (5, 'Dricus Du Plessis', 'Stillknocks', 'ZAF', 'Middleweight', 'UFC', '#C8102E', 1740, 22, 2, 0),
  (6, 'Merab Dvalishvili', 'The Machine', 'GEO', 'Bantamweight', 'UFC', '#C8102E', 1700, 18, 4, 0),
  (7, 'Mateusz Gamrot', 'Gamer', 'POL', 'Lightweight', 'KSW', '#00B4D8', 1680, 23, 2, 0),
  (8, 'Cedric Doumbe', 'The Best', 'FRA', 'Welterweight', 'PFL', '#6A0DAD', 1650, 10, 1, 0),
  (9, 'Salahdine Parnasse', 'The Moroccan Devil', 'FRA', 'Featherweight', 'Hexagone', '#FF6B35', 1670, 19, 1, 1),
  (10, 'Roberto Soldic', 'Robocop', 'BRA', 'Middleweight', 'KSW', '#00B4D8', 1660, 22, 3, 0),
  (11, 'Patricio Freire', 'Pitbull', 'BRA', 'Featherweight', 'PFL', '#6A0DAD', 1640, 35, 7, 0),
  (12, 'Arman Tsarukyan', 'Ahalkalakets', 'GEO', 'Lightweight', 'UFC', '#C8102E', 1760, 22, 3, 0),
  (13, 'Sean Strickland', 'Tarzan', 'USA', 'Middleweight', 'UFC', '#C8102E', 1720, 29, 6, 0),
  (14, 'Tom Aspinall', 'The Honey Badger', 'GBR', 'Heavyweight', 'UFC', '#C8102E', 1780, 15, 3, 0),
  (15, 'Alex Pereira', 'Poatan', 'BRA', 'Light Heavyweight', 'UFC', '#C8102E', 1800, 12, 2, 0)
ON CONFLICT (id) DO NOTHING;

-- Seed some scheduled fights
INSERT INTO public.fights (event_name, fighter_a_id, fighter_b_id, weight_class, scheduled_rounds, status, fight_date) VALUES
  ('UFC 310: Main Event', 1, 12, 'Lightweight', 5, 'scheduled', now() + interval '14 days'),
  ('UFC 310: Co-Main', 3, 2, 'Featherweight', 5, 'scheduled', now() + interval '14 days'),
  ('UFC 311: Main Event', 4, 14, 'Heavyweight', 5, 'scheduled', now() + interval '28 days'),
  ('KSW 98: Main Event', 7, 10, 'Middleweight', 5, 'scheduled', now() + interval '21 days'),
  ('PFL Championship', 8, 11, 'Welterweight', 5, 'scheduled', now() + interval '35 days'),
  ('UFC Fight Night', 5, 13, 'Middleweight', 5, 'live', now()),
  ('Hexagone MMA 18', 9, 6, 'Featherweight', 3, 'scheduled', now() + interval '42 days')
ON CONFLICT DO NOTHING;

-- Reset sequence to avoid conflicts
SELECT setval('fighters_id_seq', (SELECT MAX(id) FROM public.fighters));
SELECT setval('fights_id_seq', (SELECT MAX(id) FROM public.fights));
