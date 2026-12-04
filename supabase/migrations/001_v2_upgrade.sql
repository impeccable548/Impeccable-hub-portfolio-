-- ============================================================================
-- IMPECCABLE HUB V2 — ADDITIVE, BACKWARD-COMPATIBLE SUPABASE MIGRATION
-- Safe to run in Supabase SQL Editor. Does NOT rename or drop existing columns,
-- and does NOT overwrite existing non-null values.
-- ============================================================================

-- 1. Evolve `projects` table with nullable/default V2 fields
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'selected',
  ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'Built',
  ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS problem TEXT,
  ADD COLUMN IF NOT EXISTS approach TEXT,
  ADD COLUMN IF NOT EXISTS architecture TEXT,
  ADD COLUMN IF NOT EXISTS github_url TEXT,
  ADD COLUMN IF NOT EXISTS year TEXT;

-- 2. Evolve `skills` table with nullable `category` for Toolbox grouping
ALTER TABLE public.skills
  ADD COLUMN IF NOT EXISTS category TEXT;

-- 3. Backfill existing Selected Work records (COALESCE preserves any non-null values)
UPDATE public.projects
SET
  category = COALESCE(category, 'selected'),
  status = COALESCE(status, 'Built'),
  featured = COALESCE(featured, false),
  year = COALESCE(year, '2025'),
  github_url = COALESCE(github_url, 'https://github.com/impeccable548/mappy'),
  problem = COALESCE(problem, 'Exploring browser geolocation, worldwide place search, and route navigation flows in a lightweight web interface.'),
  approach = COALESCE(approach, 'Built a responsive React + Tailwind interface for location lookup and navigation testing.')
WHERE LOWER(TRIM(title)) = 'mappy';

UPDATE public.projects
SET
  category = COALESCE(category, 'selected'),
  status = COALESCE(status, 'Built'),
  featured = COALESCE(featured, false),
  year = COALESCE(year, '2025'),
  github_url = COALESCE(github_url, 'https://github.com/impeccable548/Paybill'),
  problem = COALESCE(problem, 'Designing a clean, fast-loading responsive landing interface with clear layout hierarchy.'),
  approach = COALESCE(approach, 'Implemented semantic HTML, CSS, and vanilla JavaScript deployed on Vercel.')
WHERE LOWER(TRIM(title)) = 'paybill';

UPDATE public.projects
SET
  category = COALESCE(category, 'selected'),
  status = COALESCE(status, 'Built'),
  featured = COALESCE(featured, false),
  year = COALESCE(year, '2026'),
  github_url = COALESCE(github_url, 'https://github.com/impeccable548/swiftshop-uniben'),
  problem = COALESCE(problem, 'Connecting campus vendors and students in a practical mini e-commerce workflow.'),
  approach = COALESCE(approach, 'Built a TypeScript, React, and Supabase storefront to practice structured product data and state.')
WHERE LOWER(TRIM(title)) = 'swiftshop';

-- 4. Insert Arete into Selected Work (verified from github.com/impeccable548/Arete)
INSERT INTO public.projects (
  title,
  description,
  category,
  status,
  featured,
  year,
  tech_stack,
  link,
  github_url,
  problem,
  approach,
  architecture,
  created_at
)
SELECT
  'Arete',
  'Full-stack Solana Pay invoicing and settlement platform built in a pnpm monorepo with wallet-native SIWS auth and OpenAPI-driven type safety.',
  'selected',
  'Built',
  false,
  '2026',
  ARRAY['React', 'TypeScript', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Solana Pay', 'OpenAPI', 'Zod', 'React Query'],
  'https://arete-adbw.onrender.com',
  'https://github.com/impeccable548/Arete',
  'Building non-custodial Solana Pay invoicing with wallet-native authentication while keeping API validation, DB schema, and client queries synchronized.',
  'Built a pnpm monorepo with SIWS nonce/JWT auth, Solana Pay QR invoice generation, on-chain reference polling via getSignaturesForAddress, and OpenAPI codegen for Zod + React Query.',
  'React + Vite (orval React Query) → Express + Zod API → PostgreSQL / Drizzle + Solana RPC',
  '2026-07-05T14:59:47Z'::timestamp
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects WHERE LOWER(TRIM(title)) = 'arete'
);

-- 5. Seed Lab / Experiment records if not already present
INSERT INTO public.projects (
  title,
  description,
  category,
  status,
  featured,
  year,
  tech_stack,
  github_url,
  problem,
  approach,
  architecture,
  created_at
)
SELECT
  'Perspica',
  'Agent-powered project intelligence pipeline (ongoing rebuild from an earlier Solana transaction decoder).',
  'lab',
  'Active Rebuild',
  false,
  '2026',
  ARRAY['Next.js', 'React', 'JavaScript', 'LLM APIs'],
  'https://github.com/impeccable548/Perspica',
  'Can a structured multi-step pipeline turn a raw project URL into evidence-backed analysis without inventing claims?',
  'Rebuilding the architecture to separate source discovery and evidence gathering from synthesis and reporting.',
  'Project URL → Discovery → Sources → Evidence → Analysis → Intelligence → Report',
  NOW()
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects WHERE LOWER(TRIM(title)) = 'perspica'
);

INSERT INTO public.projects (
  title,
  description,
  category,
  status,
  featured,
  year,
  tech_stack,
  github_url,
  problem,
  approach,
  created_at
)
SELECT
  'BurnOut',
  'Open-source Solana account scanner that inspects open token accounts and reclaims unused rent fees.',
  'lab',
  'Experiment',
  false,
  '2026',
  ARRAY['TypeScript', 'Solana Web3'],
  'https://github.com/impeccable548/BurnOut',
  'Inactive on-chain token accounts quietly lock small SOL rent balances across wallets.',
  'Built an open-source ledger scanner to identify closable accounts and test automated rent reclamation.',
  NOW() - INTERVAL '1 day'
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects WHERE LOWER(TRIM(title)) = 'burnout'
);

INSERT INTO public.projects (
  title,
  description,
  category,
  status,
  featured,
  year,
  tech_stack,
  link,
  github_url,
  problem,
  approach,
  created_at
)
SELECT
  'Promptdeck',
  'Lightweight workspace experiment for organizing reusable AI prompts and automation steps.',
  'lab',
  'Experiment',
  false,
  '2025',
  ARRAY['JavaScript', 'LLM APIs'],
  'https://promptdeck-two.vercel.app',
  'https://github.com/impeccable548/Promptdeck-',
  'Ad-hoc prompts scattered across chats make repeatable AI-assisted engineering harder to test and refine.',
  'Prototyped a structured prompt deck to test repeatable workflows and fast iteration.',
  NOW() - INTERVAL '2 days'
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects WHERE LOWER(TRIM(title)) = 'promptdeck'
);
