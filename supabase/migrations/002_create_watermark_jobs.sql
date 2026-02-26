--Run this in your Supabase Dashboard > SQL Editor
-- Create watermark_jobs table
CREATE TABLE IF NOT EXISTS public.watermark_jobs (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  job_type       TEXT CHECK (job_type IN ('encrypt', 'decrypt')),
  file_type      TEXT CHECK (file_type IN ('image', 'pdf', 'audio')),
  file_name      TEXT,
  file_size      BIGINT,
  status         TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  watermark_text TEXT,
  error_msg      TEXT,
  original_url   TEXT, -- Added to track file locations (bucket URLs)
  processed_url  TEXT, -- Added to track file locations
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.watermark_jobs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can insert own jobs"
  ON public.watermark_jobs
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own jobs"
  ON public.watermark_jobs
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own jobs"
  ON public.watermark_jobs
  FOR UPDATE
  USING (auth.uid() = user_id);
