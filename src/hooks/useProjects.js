import { useState, useEffect, useMemo, useCallback } from 'react'
import { db, storage, realtime, handleSupabaseError } from '../lib/supabase'
import toast from 'react-hot-toast'

// Verified metadata defaults for existing records before the V2 SQL migration columns are populated.
// Database columns always take precedence whenever non-null.
const VERIFIED_PROJECT_DEFAULTS = {
  arete: {
    category: 'selected',
    status: 'Built',
    featured: false,
    year: '2026',
    github_url: 'https://github.com/impeccable548/Arete',
    problem:
      'Building non-custodial Solana Pay invoicing with wallet-native authentication while keeping API validation, DB schema, and client queries synchronized.',
    approach:
      'Built a pnpm monorepo with SIWS nonce/JWT auth, Solana Pay QR invoice generation, on-chain reference polling via getSignaturesForAddress, and OpenAPI codegen for Zod + React Query.',
    architecture:
      'React + Vite (orval React Query) → Express + Zod API → PostgreSQL / Drizzle + Solana RPC',
  },
  mappy: {
    category: 'selected',
    status: 'Built',
    featured: false,
    year: '2025',
    github_url: 'https://github.com/impeccable548/mappy',
    problem:
      'Exploring browser geolocation, worldwide place search, and route navigation flows in a lightweight web interface.',
    approach:
      'Built a responsive React + Tailwind interface for location lookup and navigation testing.',
  },
  paybill: {
    category: 'selected',
    status: 'Built',
    featured: false,
    year: '2025',
    github_url: 'https://github.com/impeccable548/Paybill',
    problem:
      'Designing a clean, fast-loading responsive landing interface with clear layout hierarchy.',
    approach:
      'Implemented semantic HTML, CSS, and vanilla JavaScript deployed on Vercel.',
  },
  swiftshop: {
    category: 'selected',
    status: 'Built',
    featured: false,
    year: '2026',
    github_url: 'https://github.com/impeccable548/swiftshop-uniben',
    problem:
      'Connecting campus vendors and students in a practical mini e-commerce workflow.',
    approach:
      'Built a TypeScript, React, and Supabase storefront to practice structured product data and state.',
  },
  perspica: {
    category: 'lab',
    status: 'Active Rebuild',
    featured: false,
    year: '2026',
    github_url: 'https://github.com/impeccable548/Perspica',
    problem:
      'Turning raw project URLs and fragmented public signals into structured, verifiable intelligence instead of vague AI summaries.',
    approach:
      'Ongoing rebuild evolving from an earlier Solana transaction decoder toward agent-powered project discovery, evidence gathering, and structured reporting.',
    architecture: 'Project URL → Discovery → Sources → Evidence → Analysis → Intelligence → Report',
  },
}

// Shown in Selected Work until Arete is inserted into Supabase via migration/Admin
const INITIAL_SELECTED_FALLBACKS = [
  {
    id: 'selected-arete',
    title: 'Arete',
    description:
      'Full-stack Solana Pay invoicing and settlement platform built in a pnpm monorepo with wallet-native SIWS auth and OpenAPI-driven type safety.',
    category: 'selected',
    status: 'Built',
    featured: false,
    year: '2026',
    tech_stack: [
      'React',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'Drizzle ORM',
      'Solana Pay',
      'OpenAPI',
      'Zod',
      'React Query',
    ],
    link: 'https://arete-adbw.onrender.com',
    github_url: 'https://github.com/impeccable548/Arete',
    problem:
      'Building non-custodial Solana Pay invoicing with wallet-native authentication while keeping API validation, DB schema, and client queries synchronized.',
    approach:
      'Built a pnpm monorepo with SIWS nonce/JWT auth, Solana Pay QR invoice generation, on-chain reference polling via getSignaturesForAddress, and OpenAPI codegen for Zod + React Query.',
    architecture:
      'React + Vite (orval React Query) → Express + Zod API → PostgreSQL / Drizzle + Solana RPC',
    isSeedFallback: true,
  },
]

// Shown in Lab only when no `category = 'lab'` rows exist in Supabase yet.
const INITIAL_LAB_RECORDS = [
  {
    id: 'lab-perspica',
    title: 'Perspica',
    description:
      'Agent-powered project intelligence pipeline (ongoing rebuild from an earlier Solana transaction decoder).',
    category: 'lab',
    status: 'Active Rebuild',
    featured: false,
    year: '2026',
    tech_stack: ['Next.js', 'React', 'JavaScript', 'LLM APIs'],
    link: null,
    github_url: 'https://github.com/impeccable548/Perspica',
    problem:
      'Can a structured multi-step pipeline turn a raw project URL into evidence-backed analysis without inventing claims?',
    approach:
      'Rebuilding the architecture to separate source discovery and evidence gathering from synthesis and reporting.',
    architecture: 'Project URL → Discovery → Sources → Evidence → Analysis → Intelligence → Report',
    isSeedFallback: true,
  },
  {
    id: 'lab-burnout',
    title: 'BurnOut',
    description:
      'Open-source Solana account scanner that inspects open token accounts and reclaims unused rent fees.',
    category: 'lab',
    status: 'Experiment',
    featured: false,
    year: '2026',
    tech_stack: ['TypeScript', 'Solana Web3'],
    link: null,
    github_url: 'https://github.com/impeccable548/BurnOut',
    problem:
      'Inactive on-chain token accounts quietly lock small SOL rent balances across wallets.',
    approach:
      'Built an open-source ledger scanner to identify closable accounts and test automated rent reclamation.',
    isSeedFallback: true,
  },
  {
    id: 'lab-promptdeck',
    title: 'Promptdeck',
    description:
      'Lightweight workspace experiment for organizing reusable AI prompts and automation steps.',
    category: 'lab',
    status: 'Experiment',
    featured: false,
    year: '2025',
    tech_stack: ['JavaScript', 'LLM APIs'],
    link: 'https://promptdeck-two.vercel.app',
    github_url: 'https://github.com/impeccable548/Promptdeck-',
    problem:
      'Ad-hoc prompts scattered across chats make repeatable AI-assisted engineering harder to test and refine.',
    approach:
      'Prototyped a structured prompt deck to test repeatable workflows and fast iteration.',
    isSeedFallback: true,
  },
]

const enrichProject = (project) => {
  const key = (project.title || '').trim().toLowerCase()
  const defaults = VERIFIED_PROJECT_DEFAULTS[key] || {}

  return {
    ...project,
    category: project.category || defaults.category || 'selected',
    status: project.status || defaults.status || 'Built',
    featured: typeof project.featured === 'boolean' ? project.featured : Boolean(defaults.featured),
    year: project.year || defaults.year || (project.created_at ? new Date(project.created_at).getFullYear().toString() : ''),
    github_url: project.github_url || defaults.github_url || null,
    problem: project.problem || defaults.problem || null,
    approach: project.approach || defaults.approach || null,
    architecture: project.architecture || defaults.architecture || null,
  }
}

export const useProjects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true)
      const { data, error: fetchError } = await db.projects.getAll()

      if (fetchError) throw fetchError

      setProjects((data || []).map(enrichProject))
      setError(null)
    } catch (err) {
      console.error('Fetch projects error:', err)
      setError(handleSupabaseError(err))
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }, [])

  const addProject = async (projectData) => {
    try {
      const { data, error: createError, schemaPartial } = await db.projects.create(projectData)

      if (createError) throw createError

      const enriched = enrichProject(data)
      setProjects((prev) => [enriched, ...prev])
      if (schemaPartial) {
        toast.success('Project saved (run SQL migration to store extra V2 fields)')
      } else {
        toast.success('Project added successfully!')
      }
      return { data: enriched, error: null }
    } catch (err) {
      console.error('Add project error:', err)
      const errorMsg = handleSupabaseError(err)
      toast.error(errorMsg || 'Failed to add project')
      return { data: null, error: err }
    }
  }

  const updateProject = async (id, updates) => {
    try {
      const { data, error: updateError, schemaPartial } = await db.projects.update(id, updates)

      if (updateError) throw updateError

      const enriched = enrichProject(data)
      setProjects((prev) => prev.map((p) => (p.id === id ? enriched : p)))
      if (schemaPartial) {
        toast.success('Project updated (run SQL migration to store extra V2 fields)')
      } else {
        toast.success('Project updated successfully!')
      }
      return { data: enriched, error: null }
    } catch (err) {
      console.error('Update project error:', err)
      const errorMsg = handleSupabaseError(err)
      toast.error(errorMsg || 'Failed to update project')
      return { data: null, error: err }
    }
  }

  const deleteProject = async (id, imageUrl) => {
    try {
      if (imageUrl && imageUrl.includes('/uploads/')) {
        const path = imageUrl.split('/uploads/')[1]
        if (path) {
          await storage.deleteFile('uploads', path)
        }
      }

      const { error: deleteError } = await db.projects.delete(id)

      if (deleteError) throw deleteError

      setProjects((prev) => prev.filter((p) => p.id !== id))
      toast.success('Project deleted successfully!')
      return { error: null }
    } catch (err) {
      console.error('Delete project error:', err)
      const errorMsg = handleSupabaseError(err)
      toast.error(errorMsg || 'Failed to delete project')
      return { error: err }
    }
  }

  const uploadProjectImage = async (file, projectId) => {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `projects/${projectId || Date.now()}.${fileExt}`

      const { error: uploadError } = await storage.uploadFile('uploads', fileName, file)

      if (uploadError) throw uploadError

      const publicUrl = storage.getPublicUrl('uploads', fileName)

      toast.success('Image uploaded successfully!')
      return { url: publicUrl, error: null }
    } catch (err) {
      console.error('Upload image error:', err)
      toast.error('Failed to upload image')
      return { url: null, error: err }
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  useEffect(() => {
    const channel = realtime.subscribeToProjects((payload) => {
      if (payload.eventType === 'INSERT') {
        setProjects((prev) => {
          if (prev.some((p) => p.id === payload.new.id)) return prev
          return [enrichProject(payload.new), ...prev]
        })
      } else if (payload.eventType === 'UPDATE') {
        setProjects((prev) =>
          prev.map((p) => (p.id === payload.new.id ? enrichProject(payload.new) : p))
        )
      } else if (payload.eventType === 'DELETE') {
        setProjects((prev) => prev.filter((p) => p.id !== payload.old.id))
      }
    })

    return () => {
      realtime.unsubscribe(channel)
    }
  }, [])

  const { featuredProjects, selectedProjects, labProjects } = useMemo(() => {
    const labFromDb = projects.filter((p) => p.category === 'lab')
    const workItems = projects.filter((p) => p.category !== 'lab')
    const existingTitles = new Set(projects.map((p) => (p.title || '').trim().toLowerCase()))

    const missingSelected = INITIAL_SELECTED_FALLBACKS.filter(
      (item) => !existingTitles.has(item.title.trim().toLowerCase())
    )

    return {
      featuredProjects: workItems.filter((p) => p.featured),
      selectedProjects: [...missingSelected, ...workItems.filter((p) => !p.featured)],
      labProjects: labFromDb.length > 0 ? labFromDb : INITIAL_LAB_RECORDS,
    }
  }, [projects])

  return {
    projects,
    featuredProjects,
    selectedProjects,
    labProjects,
    loading,
    error,
    fetchProjects,
    addProject,
    updateProject,
    deleteProject,
    uploadProjectImage,
  }
}

export default useProjects