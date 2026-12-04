import { useState, useEffect, useMemo, useCallback } from 'react'
import { db, storage, realtime, handleSupabaseError } from '../lib/supabase'
import toast from 'react-hot-toast'

export const TOOLBOX_CATEGORY_ORDER = [
  { key: 'application', label: 'APPLICATION', subtitle: 'Interfaces & frontend state' },
  { key: 'backend', label: 'BACKEND', subtitle: 'APIs, logic & server frameworks' },
  { key: 'data', label: 'DATA', subtitle: 'Persistence, schemas & queries' },
  { key: 'ai', label: 'AI', subtitle: 'Practical AI-assisted engineering' },
  { key: 'infrastructure', label: 'INFRASTRUCTURE', subtitle: 'Versioning & deployment' },
  { key: 'exploring', label: 'EXPLORING', subtitle: 'Actively studying & testing' },
]

// Baseline toolbox entries so honest categories are complete even before optional SQL seeding
const BASELINE_TOOLBOX = {
  application: ['React', 'JavaScript', 'TypeScript', 'HTML / CSS'],
  backend: ['Python', 'Flask', 'Django', 'Node.js / Express', 'REST APIs'],
  data: ['Supabase', 'PostgreSQL', 'Drizzle ORM'],
  ai: ['LLM APIs', 'AI-assisted workflows'],
  infrastructure: ['Git', 'GitHub', 'Vercel'],
  exploring: ['Docker', 'Ollama', 'LangGraph', 'Open-source models', 'Agents', 'RAG', 'Cloudflare'],
}

// Normalize legacy Supabase skill names so they match cleanly without duplicates
const normalizeDisplayName = (rawName = '') => {
  const trimmed = rawName.trim()
  const lower = trimmed.toLowerCase()
  if (lower.startsWith('react')) return 'React'
  if (lower.startsWith('tailwindcss') || lower === 'tailwind css') return 'Tailwind CSS'
  if (lower === 'html' || lower === 'css') return 'HTML / CSS'
  if (lower.includes('django') && lower.includes('flask')) return 'Django & Flask'
  if (lower.startsWith('solidity')) return 'Solidity'
  if (lower.startsWith('rust')) return 'Rust'
  if (lower.startsWith('typescript')) return 'TypeScript'
  if (lower.startsWith('javascript')) return 'JavaScript'
  if (lower.startsWith('python')) return 'Python'
  return trimmed
}

const inferCategoryFromName = (name = '') => {
  const lower = name.toLowerCase()
  if (
    lower.includes('docker') ||
    lower.includes('ollama') ||
    lower.includes('langgraph') ||
    lower.includes('open-source') ||
    lower.includes('agent') ||
    lower.includes('rag') ||
    lower.includes('solidity') ||
    lower.includes('rust') ||
    lower.includes('cloudflare')
  ) {
    return 'exploring'
  }
  if (lower.includes('supabase') || lower.includes('postgres') || lower.includes('sql')) {
    return 'data'
  }
  if (lower.includes('llm') || lower.includes('ai')) {
    return 'ai'
  }
  if (lower.includes('git') || lower.includes('vercel')) {
    return 'infrastructure'
  }
  if (
    lower.includes('python') ||
    lower.includes('django') ||
    lower.includes('flask') ||
    lower.includes('api')
  ) {
    return 'backend'
  }
  if (
    lower.includes('react') ||
    lower.includes('next') ||
    lower.includes('javascript') ||
    lower.includes('typescript') ||
    lower.includes('html') ||
    lower.includes('css') ||
    lower.includes('tailwind')
  ) {
    return 'application'
  }
  return null
}

export const useSkills = () => {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all skills
  const fetchSkills = useCallback(async () => {
    try {
      setLoading(true)
      const { data, error: fetchError } = await db.skills.getAll()

      if (fetchError) throw fetchError

      setSkills(data || [])
      setError(null)
    } catch (err) {
      console.error('Fetch skills error:', err)
      setError(handleSupabaseError(err))
      toast.error('Failed to load skills')
    } finally {
      setLoading(false)
    }
  }, [])

  // Add new skill
  const addSkill = async (skillData) => {
    try {
      const { data, error: createError, schemaPartial } = await db.skills.create(skillData)

      if (createError) throw createError

      setSkills((prev) => [...prev, data])
      if (schemaPartial) {
        toast.success('Skill saved (run SQL migration to persist category)')
      } else {
        toast.success('Skill added successfully!')
      }
      return { data, error: null }
    } catch (err) {
      console.error('Add skill error:', err)
      const errorMsg = handleSupabaseError(err)
      toast.error(errorMsg || 'Failed to add skill')
      return { data: null, error: err }
    }
  }

  // Update skill
  const updateSkill = async (id, updates) => {
    try {
      const { data, error: updateError, schemaPartial } = await db.skills.update(id, updates)

      if (updateError) throw updateError

      setSkills((prev) => prev.map((s) => (s.id === id ? data : s)))
      if (schemaPartial) {
        toast.success('Skill updated (run SQL migration to persist category)')
      } else {
        toast.success('Skill updated successfully!')
      }
      return { data, error: null }
    } catch (err) {
      console.error('Update skill error:', err)
      const errorMsg = handleSupabaseError(err)
      toast.error(errorMsg || 'Failed to update skill')
      return { data: null, error: err }
    }
  }

  // Delete skill
  const deleteSkill = async (id, iconUrl) => {
    try {
      if (iconUrl && iconUrl.includes('/uploads/')) {
        const path = iconUrl.split('/uploads/')[1]
        if (path) {
          await storage.deleteFile('uploads', path)
        }
      }

      const { error: deleteError } = await db.skills.delete(id)

      if (deleteError) throw deleteError

      setSkills((prev) => prev.filter((s) => s.id !== id))
      toast.success('Skill deleted successfully!')
      return { error: null }
    } catch (err) {
      console.error('Delete skill error:', err)
      const errorMsg = handleSupabaseError(err)
      toast.error(errorMsg || 'Failed to delete skill')
      return { error: err }
    }
  }

  // Upload skill icon
  const uploadSkillIcon = async (file, skillName) => {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `skills/${skillName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.${fileExt}`

      const { error: uploadError } = await storage.uploadFile('uploads', fileName, file)

      if (uploadError) throw uploadError

      const publicUrl = storage.getPublicUrl('uploads', fileName)

      toast.success('Icon uploaded successfully!')
      return { url: publicUrl, error: null }
    } catch (err) {
      console.error('Upload icon error:', err)
      toast.error('Failed to upload icon')
      return { url: null, error: err }
    }
  }

  // Initial fetch
  useEffect(() => {
    fetchSkills()
  }, [fetchSkills])

  // Real-time subscription
  useEffect(() => {
    const channel = realtime.subscribeToSkills((payload) => {
      if (payload.eventType === 'INSERT') {
        setSkills((prev) => {
          if (prev.some((s) => s.id === payload.new.id)) return prev
          return [...prev, payload.new]
        })
      } else if (payload.eventType === 'UPDATE') {
        setSkills((prev) => prev.map((s) => (s.id === payload.new.id ? payload.new : s)))
      } else if (payload.eventType === 'DELETE') {
        setSkills((prev) => prev.filter((s) => s.id !== payload.old.id))
      }
    })

    return () => {
      realtime.unsubscribe(channel)
    }
  }, [])

  // Categorized Toolbox groups combining live Supabase skills with honest baseline categories
  const toolboxCategories = useMemo(() => {
    const buckets = {
      application: new Set(),
      backend: new Set(),
      data: new Set(),
      ai: new Set(),
      infrastructure: new Set(),
      exploring: new Set(),
    }

    skills.forEach((skill) => {
      const explicitCategory = skill.category?.toLowerCase()
      const inferredCategory = inferCategoryFromName(skill.name)
      const targetCategory =
        explicitCategory && buckets[explicitCategory] ? explicitCategory : inferredCategory

      if (!targetCategory) return

      const display = normalizeDisplayName(skill.name)
      if (display === 'Django & Flask') {
        buckets[targetCategory].add('Django')
        buckets[targetCategory].add('Flask')
      } else {
        buckets[targetCategory].add(display)
      }
    })

    // Ensure baseline curated categories are represented cleanly without duplicates
    Object.entries(BASELINE_TOOLBOX).forEach(([cat, items]) => {
      items.forEach((item) => {
        buckets[cat].add(item)
      })
    })

    return TOOLBOX_CATEGORY_ORDER.map((group) => ({
      ...group,
      items: Array.from(buckets[group.key]),
    }))
  }, [skills])

  return {
    skills,
    toolboxCategories,
    loading,
    error,
    fetchSkills,
    addSkill,
    updateSkill,
    deleteSkill,
    uploadSkillIcon,
  }
}

export default useSkills