import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Lock,
  LogOut,
  Plus,
  Edit,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  Save,
  Loader,
  Eye,
  EyeOff,
  Mail,
  MessageCircle,
  ExternalLink,
} from 'lucide-react'
import { useAdmin, useProjects, useSkills, useContact } from '../hooks'
import { TOOLBOX_CATEGORY_ORDER } from '../hooks/useSkills'
import { storage } from '../lib/supabase'
import toast from 'react-hot-toast'

const EMPTY_PROJECT_FORM = {
  title: '',
  description: '',
  tech_stack: '',
  link: '',
  github_url: '',
  category: 'selected',
  status: 'Built',
  featured: false,
  year: new Date().getFullYear().toString(),
  problem: '',
  approach: '',
  architecture: '',
  image_url: '',
}

const EMPTY_SKILL_FORM = {
  name: '',
  category: 'application',
  level: 5,
  icon_url: '',
}

const AdminPanel = ({ isOpen, onClose }) => {
  const { isAdmin, login, logout, loading: authLoading } = useAdmin()
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
    uploadProjectImage,
  } = useProjects()
  const {
    skills,
    addSkill,
    updateSkill,
    deleteSkill,
    uploadSkillIcon,
  } = useSkills()
  const { messages, fetchMessages, deleteMessage } = useContact()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState('projects')
  const [editingItem, setEditingItem] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    if (isOpen && isAdmin) {
      fetchMessages()
    }
  }, [isOpen, isAdmin, fetchMessages])

  const handleLogin = async (e) => {
    e.preventDefault()
    const { success } = await login(email, password)
    if (success) {
      setEmail('')
      setPassword('')
    }
  }

  const handleLogout = async () => {
    await logout()
    onClose()
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.96, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.96, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Admin Dashboard"
          className="bg-paper rounded-xl shadow-notebook-lg w-full max-w-6xl max-h-[90vh] overflow-hidden border-2 border-ink my-8"
        >
          {/* Header */}
          <div className="bg-ink text-paper p-4 sm:p-6 flex justify-between items-center border-b-2 border-ink">
            <div className="flex items-center gap-3">
              <Lock className="w-6 h-6 text-amber-400" aria-hidden="true" />
              <div>
                <h2 className="heading-font text-xl sm:text-2xl font-bold text-paper">
                  Impeccable CMS
                </h2>
                {isAdmin && (
                  <p className="mono-label text-xs text-amber-300">
                    Authenticated · Providence
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="bg-red-700 hover:bg-red-800 text-white px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 text-xs sm:text-sm"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close admin panel"
                className="text-paper hover:bg-white/10 p-2 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-96px)]">
            {!isAdmin ? (
              <LoginForm
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                handleLogin={handleLogin}
                authLoading={authLoading}
              />
            ) : (
              <AdminContent
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                projects={projects}
                skills={skills}
                messages={messages}
                deleteMessage={deleteMessage}
                addProject={addProject}
                updateProject={updateProject}
                deleteProject={deleteProject}
                uploadProjectImage={uploadProjectImage}
                addSkill={addSkill}
                updateSkill={updateSkill}
                deleteSkill={deleteSkill}
                uploadSkillIcon={uploadSkillIcon}
                editingItem={editingItem}
                setEditingItem={setEditingItem}
                showAddForm={showAddForm}
                setShowAddForm={setShowAddForm}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const LoginForm = ({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  handleLogin,
  authLoading,
}) => (
  <form onSubmit={handleLogin} className="p-6 sm:p-10 text-center max-w-md mx-auto">
    <Lock className="w-12 h-12 text-amber-800 mx-auto mb-4" aria-hidden="true" />
    <h3 className="heading-font text-2xl font-bold text-ink mb-2">Admin Login</h3>
    <p className="text-sm text-ink-muted mb-6">
      Sign in with your Supabase Auth credentials
    </p>

    <div className="space-y-4 text-left">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="w-full px-4 py-2.5 bg-paper-card border-2 border-ink/40 focus:border-ink rounded-lg text-base"
        autoFocus
      />

      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full px-4 py-2.5 pr-12 bg-paper-card border-2 border-ink/40 focus:border-ink rounded-lg text-base"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      <button
        type="submit"
        disabled={authLoading || !email || !password}
        className="w-full bg-ink hover:bg-amber-900 disabled:bg-ink/50 text-paper py-3 rounded-lg font-bold text-base flex items-center justify-center gap-2"
      >
        {authLoading ? (
          <>
            <Loader className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Sign In</span>
          </>
        )}
      </button>
    </div>

    <p className="mt-5 mono-label text-[11px] text-ink-faint">
      Verified via Supabase Auth + VITE_ADMIN_UID
    </p>
  </form>
)

const AdminContent = ({
  activeTab,
  setActiveTab,
  projects,
  skills,
  messages,
  deleteMessage,
  addProject,
  updateProject,
  deleteProject,
  uploadProjectImage,
  addSkill,
  updateSkill,
  deleteSkill,
  uploadSkillIcon,
  editingItem,
  setEditingItem,
  showAddForm,
  setShowAddForm,
}) => {
  const tabs = [
    { id: 'projects', label: 'Projects', count: projects.length },
    { id: 'skills', label: 'Skills', count: skills.length },
    { id: 'messages', label: 'Messages', count: messages.length },
    { id: 'settings', label: 'Settings', count: 0 },
  ]

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap gap-2 mb-6 border-b-2 border-ink/15 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id)
              setShowAddForm(false)
              setEditingItem(null)
            }}
            className={`mono-label text-xs font-bold px-4 py-2.5 rounded-lg border-2 border-ink transition-colors ${
              activeTab === tab.id
                ? 'bg-ink text-paper'
                : 'bg-paper-card text-ink hover:bg-paper-tint'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded bg-amber-600 text-white text-[10px]">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {activeTab === 'projects' && (
        <ProjectsTab
          projects={projects}
          addProject={addProject}
          updateProject={updateProject}
          deleteProject={deleteProject}
          uploadProjectImage={uploadProjectImage}
          editingItem={editingItem}
          setEditingItem={setEditingItem}
          showAddForm={showAddForm}
          setShowAddForm={setShowAddForm}
        />
      )}

      {activeTab === 'skills' && (
        <SkillsTab
          skills={skills}
          addSkill={addSkill}
          updateSkill={updateSkill}
          deleteSkill={deleteSkill}
          uploadSkillIcon={uploadSkillIcon}
          editingItem={editingItem}
          setEditingItem={setEditingItem}
          showAddForm={showAddForm}
          setShowAddForm={setShowAddForm}
        />
      )}

      {activeTab === 'messages' && (
        <MessagesTab messages={messages} deleteMessage={deleteMessage} />
      )}

      {activeTab === 'settings' && <SettingsTab />}
    </div>
  )
}

const ProjectsTab = ({
  projects,
  addProject,
  updateProject,
  deleteProject,
  uploadProjectImage,
  editingItem,
  setEditingItem,
  showAddForm,
  setShowAddForm,
}) => {
  const [formData, setFormData] = useState(EMPTY_PROJECT_FORM)
  const [uploading, setUploading] = useState(false)

  const handleImageUpload = async (e, projectId = null) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    const { url } = await uploadProjectImage(file, projectId)
    if (url) {
      setFormData((prev) => ({ ...prev, image_url: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.description) {
      toast.error('Please fill in title and description')
      return
    }

    const projectData = {
      title: formData.title,
      description: formData.description,
      tech_stack: formData.tech_stack
        ? formData.tech_stack.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
      link: formData.link || null,
      github_url: formData.github_url || null,
      category: formData.category || 'selected',
      status: formData.status || 'Built',
      featured: Boolean(formData.featured),
      year: formData.year || null,
      problem: formData.problem || null,
      approach: formData.approach || null,
      architecture: formData.architecture || null,
      image_url: formData.image_url || null,
    }

    if (editingItem) {
      await updateProject(editingItem.id, projectData)
      setEditingItem(null)
    } else {
      await addProject(projectData)
      setShowAddForm(false)
    }

    setFormData(EMPTY_PROJECT_FORM)
  }

  const handleEdit = (project) => {
    setEditingItem(project)
    setFormData({
      title: project.title || '',
      description: project.description || '',
      tech_stack: Array.isArray(project.tech_stack) ? project.tech_stack.join(', ') : '',
      link: project.link || '',
      github_url: project.github_url || '',
      category: project.category || 'selected',
      status: project.status || 'Built',
      featured: Boolean(project.featured),
      year: project.year || '',
      problem: project.problem || '',
      approach: project.approach || '',
      architecture: project.architecture || '',
      image_url: project.image_url || '',
    })
    setShowAddForm(true)
  }

  const handleDelete = async (project) => {
    if (window.confirm(`Delete "${project.title}"?`)) {
      await deleteProject(project.id, project.image_url)
    }
  }

  return (
    <div>
      {!showAddForm && (
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="mb-6 bg-notebook-green hover:bg-emerald-800 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 border-2 border-ink shadow-notebook-sm"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add New Project
        </button>
      )}

      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-paper-card p-5 sm:p-6 rounded-xl border-2 border-ink shadow-notebook-sm mb-6 space-y-4"
        >
          <h4 className="heading-font text-xl font-bold text-ink">
            {editingItem ? 'Edit Project' : 'Add New Project'}
          </h4>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Project Title *"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
            />
            <input
              type="text"
              placeholder="Year (e.g. 2026)"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
            />
          </div>

          <textarea
            required
            placeholder="One-line Description *"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={2}
            className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink resize-none"
          />

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block mono-label text-[11px] font-bold text-ink-muted mb-1">
                CATEGORY
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border-2 border-ink/30 rounded-lg bg-white"
              >
                <option value="selected">Selected Work</option>
                <option value="lab">Lab / Experiment</option>
              </select>
            </div>
            <div>
              <label className="block mono-label text-[11px] font-bold text-ink-muted mb-1">
                STATUS
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border-2 border-ink/30 rounded-lg bg-white"
              >
                <option value="Built">Built</option>
                <option value="Active">Active</option>
                <option value="Active Rebuild">Active Rebuild</option>
                <option value="Experiment">Experiment</option>
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-sm text-ink">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 accent-amber-700"
                />
                Featured Project
              </label>
            </div>
          </div>

          <textarea
            placeholder="Problem / Question explored (optional)"
            value={formData.problem}
            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
            rows={2}
            className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink resize-none"
          />

          <textarea
            placeholder="Build / Approach notes (optional)"
            value={formData.approach}
            onChange={(e) => setFormData({ ...formData, approach: e.target.value })}
            rows={2}
            className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink resize-none"
          />

          <input
            type="text"
            placeholder="Architecture flow (optional, e.g. Input → Parser → Report)"
            value={formData.architecture}
            onChange={(e) => setFormData({ ...formData, architecture: e.target.value })}
            className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
          />

          <input
            type="text"
            placeholder="Tech Stack (comma separated)"
            value={formData.tech_stack}
            onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })}
            className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="url"
              placeholder="Live Demo Link"
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
            />
            <input
              type="url"
              placeholder="GitHub Repository URL"
              value={formData.github_url}
              onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
              className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
            />
          </div>

          <div>
            <label className="block mono-label text-[11px] font-bold text-ink-muted mb-1.5">
              PROJECT IMAGE
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-3 py-2 border-2 border-ink/30 rounded-lg"
            />
            {uploading && <p className="text-xs text-amber-800 mt-1">Uploading...</p>}
            {formData.image_url && (
              <img src={formData.image_url} alt="Preview" className="mt-2 h-28 rounded-lg border border-ink/30" />
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={!formData.title || !formData.description}
              className="flex-1 bg-ink hover:bg-amber-900 disabled:bg-gray-400 text-paper py-2.5 rounded-lg font-bold flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              {editingItem ? 'Update' : 'Add'} Project
            </button>

            <button
              type="button"
              onClick={() => {
                setShowAddForm(false)
                setEditingItem(null)
                setFormData(EMPTY_PROJECT_FORM)
              }}
              className="px-6 bg-gray-300 hover:bg-gray-400 text-ink py-2.5 rounded-lg font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-paper-card p-4 rounded-xl border-2 border-ink/30 flex flex-col justify-between"
          >
            <div>
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-32 object-cover rounded-lg mb-3 border border-ink/20"
                />
              )}
              <div className="flex items-start justify-between gap-2 mb-1">
                <h5 className="heading-font font-bold text-lg text-ink">{project.title}</h5>
                <span className="mono-label text-[10px] px-2 py-0.5 bg-paper-tint border border-ink/30 rounded">
                  {project.category} · {project.status}
                </span>
              </div>
              <p className="text-sm text-ink-muted mb-2 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-3 mb-2">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-xs text-amber-800 hover:underline inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    Live
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-xs text-ink hover:underline inline-flex items-center gap-1"
                  >
                    Source
                  </a>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-3 pt-2 border-t border-ink/10">
              <button
                type="button"
                onClick={() => handleEdit(project)}
                className="flex-1 bg-amber-700 hover:bg-amber-800 text-white py-1.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1"
              >
                <Edit className="w-3 h-3" aria-hidden="true" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-1.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const SkillsTab = ({
  skills,
  addSkill,
  updateSkill,
  deleteSkill,
  uploadSkillIcon,
  editingItem,
  setEditingItem,
  showAddForm,
  setShowAddForm,
}) => {
  const [formData, setFormData] = useState(EMPTY_SKILL_FORM)
  const [uploading, setUploading] = useState(false)

  const handleIconUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    const { url } = await uploadSkillIcon(file, formData.name || 'skill')
    if (url) {
      setFormData((prev) => ({ ...prev, icon_url: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name) return

    const skillData = {
      name: formData.name,
      category: formData.category,
      level: parseInt(formData.level, 10) || 5,
      icon_url: formData.icon_url || null,
    }

    if (editingItem) {
      await updateSkill(editingItem.id, skillData)
      setEditingItem(null)
    } else {
      await addSkill(skillData)
      setShowAddForm(false)
    }

    setFormData(EMPTY_SKILL_FORM)
  }

  const handleEdit = (skill) => {
    setEditingItem(skill)
    setFormData({
      name: skill.name || '',
      category: skill.category || 'application',
      level: skill.level || 5,
      icon_url: skill.icon_url || '',
    })
    setShowAddForm(true)
  }

  const handleDelete = async (skill) => {
    if (window.confirm(`Delete "${skill.name}"?`)) {
      await deleteSkill(skill.id, skill.icon_url)
    }
  }

  return (
    <div>
      {!showAddForm && (
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="mb-6 bg-notebook-green hover:bg-emerald-800 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 border-2 border-ink shadow-notebook-sm"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add New Skill
        </button>
      )}

      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-paper-card p-5 sm:p-6 rounded-xl border-2 border-ink shadow-notebook-sm mb-6 space-y-4"
        >
          <h4 className="heading-font text-xl font-bold text-ink">
            {editingItem ? 'Edit Skill' : 'Add New Skill'}
          </h4>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Technology Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg focus:border-ink"
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3.5 py-2 border-2 border-ink/30 rounded-lg bg-white"
            >
              {TOOLBOX_CATEGORY_ORDER.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mono-label text-[11px] font-bold text-ink-muted mb-1">
              CUSTOM ICON (OPTIONAL)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleIconUpload}
              className="w-full px-3 py-2 border-2 border-ink/30 rounded-lg"
            />
            {uploading && <p className="text-xs text-amber-800 mt-1">Uploading...</p>}
            {formData.icon_url && (
              <img src={formData.icon_url} alt="Preview" className="mt-2 h-14 w-14 rounded object-contain" />
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={!formData.name}
              className="flex-1 bg-ink hover:bg-amber-900 disabled:bg-gray-400 text-paper py-2.5 rounded-lg font-bold flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              {editingItem ? 'Update' : 'Add'} Skill
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false)
                setEditingItem(null)
                setFormData(EMPTY_SKILL_FORM)
              }}
              className="px-6 bg-gray-300 hover:bg-gray-400 text-ink py-2.5 rounded-lg font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="bg-paper-card p-4 rounded-xl border-2 border-ink/30 flex flex-col justify-between"
          >
            <div className="text-center mb-3">
              {skill.icon_url ? (
                <img
                  src={skill.icon_url}
                  alt={skill.name}
                  className="w-12 h-12 mx-auto mb-2 object-contain"
                />
              ) : null}
              <h5 className="font-bold text-base text-ink">{skill.name}</h5>
              {skill.category && (
                <span className="mono-label text-[10px] uppercase text-amber-800">
                  {skill.category}
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(skill)}
                className="flex-1 bg-amber-700 hover:bg-amber-800 text-white py-1 px-2 rounded text-xs font-semibold flex items-center justify-center gap-1"
              >
                <Edit className="w-3 h-3" aria-hidden="true" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(skill)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-1 px-2 rounded text-xs font-semibold flex items-center justify-center gap-1"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const MessagesTab = ({ messages, deleteMessage }) => (
  <div className="space-y-4">
    {messages.length === 0 ? (
      <p className="text-center text-ink-muted py-8 mono-label text-sm">No messages yet</p>
    ) : (
      messages.map((msg) => (
        <div
          key={msg.id}
          className="bg-paper-card p-4 rounded-xl border-2 border-ink/30"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="font-bold text-ink">{msg.name}</p>
              <a
                href={`mailto:${msg.email}`}
                className="text-sm text-amber-800 hover:underline"
              >
                {msg.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="mono-label text-xs text-ink-faint">
                {new Date(msg.created_at).toLocaleDateString()}
              </span>
              <button
                type="button"
                onClick={() => deleteMessage(msg.id)}
                aria-label={`Delete message from ${msg.name}`}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="text-sm text-ink-muted whitespace-pre-wrap">{msg.message}</p>
        </div>
      ))
    )}
  </div>
)

const SettingsTab = () => {
  const [profilePhoto, setProfilePhoto] = React.useState(null)
  const [uploadingPhoto, setUploadingPhoto] = React.useState(false)
  const [uploadingResume, setUploadingResume] = React.useState(false)

  const handleProfilePhotoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploadingPhoto(true)
    try {
      const { error } = await storage.uploadFile('uploads', 'profile/providence-dp.jpg', file)
      if (error) throw error

      toast.success('Profile photo updated!')
      setProfilePhoto(URL.createObjectURL(file))
    } catch {
      toast.error('Failed to upload photo')
    } finally {
      setUploadingPhoto(false)
    }
  }

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file')
      return
    }

    setUploadingResume(true)
    try {
      const { error } = await storage.uploadFile('uploads', 'resume/providence-resume.pdf', file)
      if (error) throw error

      toast.success('Resume updated!')
    } catch {
      toast.error('Failed to upload resume')
    } finally {
      setUploadingResume(false)
    }
  }

  const currentProfileUrl = storage.getPublicUrl('uploads', 'profile/providence-dp.jpg')

  return (
    <div className="space-y-6">
      <div className="bg-paper-card p-6 rounded-xl border-2 border-ink/30">
        <h3 className="heading-font text-lg font-bold text-ink mb-4 flex items-center gap-2">
          <ImageIcon className="w-5 h-5" aria-hidden="true" />
          Profile Photo (Fallback Storage)
        </h3>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={profilePhoto || currentProfileUrl}
            alt="Stored fallback avatar"
            className="w-24 h-24 rounded-full border-2 border-ink object-cover"
          />
          <div className="flex-1 w-full">
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePhotoUpload}
              className="w-full px-3 py-2 border-2 border-ink/30 rounded-lg"
            />
            {uploadingPhoto && <p className="text-xs text-amber-800 mt-1">Uploading...</p>}
            <p className="mono-label text-xs text-ink-faint mt-2">
              Path: uploads/profile/providence-dp.jpg (Primary avatar uses GitHub @impeccable548)
            </p>
          </div>
        </div>
      </div>

      <div className="bg-paper-card p-6 rounded-xl border-2 border-ink/30 space-y-3">
        <h3 className="heading-font text-lg font-bold text-ink flex items-center gap-2">
          <Upload className="w-5 h-5" aria-hidden="true" />
          Resume PDF
        </h3>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleResumeUpload}
          className="w-full px-3 py-2 border-2 border-ink/30 rounded-lg"
        />
        {uploadingResume && <p className="text-xs text-amber-800">Uploading...</p>}
        <p className="mono-label text-xs text-ink-faint">
          Upload will be stored at uploads/resume/providence-resume.pdf (currently hidden from public portfolio until updated).
        </p>
      </div>

      <div className="bg-paper-card p-6 rounded-xl border-2 border-ink/30 space-y-2 text-sm text-ink-muted">
        <h3 className="heading-font text-lg font-bold text-ink mb-2">Contact Env Configuration</h3>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-amber-800" aria-hidden="true" />
          <span>Public Email:</span>
          <code className="bg-paper-soft px-2 py-0.5 rounded text-xs">
            {import.meta.env.VITE_EMAIL && import.meta.env.VITE_EMAIL !== 'igheleraro2@gmail.com'
              ? import.meta.env.VITE_EMAIL
              : 'impeccable.devv@gmail.com'}
          </code>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-notebook-green" aria-hidden="true" />
          <span>VITE_WHATSAPP_NUMBER:</span>
          <code className="bg-paper-soft px-2 py-0.5 rounded text-xs">
            {import.meta.env.VITE_WHATSAPP_NUMBER || '2348069711972'}
          </code>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel