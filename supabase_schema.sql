-- SQL to setup/update the candidates table in Supabase

-- 1. Create the table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.candidates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    position TEXT NOT NULL,
    cover_note TEXT,
    resume_url TEXT,
    status TEXT DEFAULT 'active',
    stage TEXT DEFAULT 'Screening',
    
    -- AI & Scoring Columns
    score INTEGER DEFAULT 0, -- CV AI Score
    chat_score INTEGER DEFAULT 0, -- Chatbot Score
    total_score INTEGER DEFAULT 0, -- Final Combined Score
    ai_analysis JSONB, -- AI-extracted CV information (summary, skills, etc.)
    chat_transcript JSONB -- Full history of the interview chat
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.candidates ENABLE ROW LEVEL SECURITY;

-- 3. Create policies (Allowing all for this prototype)
CREATE POLICY "Allow all" ON public.candidates FOR ALL USING (true);

-- 4. Enable real-time for this table
-- Note: You can also do this in the Supabase Dashboard -> Replication
ALTER PUBLICATION supabase_realtime ADD TABLE candidates;
