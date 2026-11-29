import React, { useState } from 'react'
import { Check, Loader2, Plus, RotateCcw, Save, Sparkles, Trash2, UserCircle2 } from 'lucide-react'
import {
  EDUCATION_LEVELS,
  INTEREST_TOPICS,
  LEARNING_PACES,
  LEARNING_STYLES,
  SAMPLE_STUDENT_PROFILE,
  SKILL_CATALOG,
  SKILL_LEVEL_LABELS,
} from '../data/careerCatalog'
import { Badge, Card, CardHeader, ProgressBar } from '../components/ui/Primitives'
import { computeProfileCompleteness, getSkillCategory, getSkillName } from '../utils/careerEngine'

export function ProfilePage({ profile, onSaveProfile, onShowToast }) {
  const [draft, setDraft] = useState(profile)
  const [skillFilter, setSkillFilter] = useState('')
  const [selectedSkillToAdd, setSelectedSkillToAdd] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const completeness = computeProfileCompleteness(draft)
  const activeSkillIds = Object.keys(draft.skills || {})
  const availableSkills = SKILL_CATALOG.filter(
    (s) =>
      !activeSkillIds.includes(s.id) &&
      (s.name.toLowerCase().includes(skillFilter.toLowerCase()) ||
        s.category.toLowerCase().includes(skillFilter.toLowerCase()))
  )

  const toggleInterest = (topic) => {
    setDraft((prev) => {
      const exists = prev.interests.includes(topic)
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((t) => t !== topic)
          : [...prev.interests, topic],
      }
    })
  }

  const handleAddSkill = (skillId) => {
    const targetId = skillId || selectedSkillToAdd
    if (!targetId) return
    setDraft((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [targetId]: prev.skills[targetId] || 2,
      },
    }))
    setSelectedSkillToAdd('')
  }

  const handleSkillLevel = (skillId, level) => {
    setDraft((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skillId]: level,
      },
    }))
  }

  const handleRemoveSkill = (skillId) => {
    setDraft((prev) => {
      const next = { ...prev.skills }
      delete next[skillId]
      return { ...prev, skills: next }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.fullName.trim()) {
      setFormError('Please enter your full name before saving your profile.')
      return
    }
    if (!draft.educationLevel) {
      setFormError('Please select your current education level.')
      return
    }
    setFormError('')
    setIsSaving(true)

    window.setTimeout(() => {
      onSaveProfile({
        ...draft,
        fullName: draft.fullName.trim(),
        branch: draft.branch.trim(),
        careerGoal: draft.careerGoal.trim(),
        updatedAt: new Date().toISOString(),
      })
      setIsSaving(false)
      onShowToast('Student profile saved locally.', 'success')
    }, 260)
  }

  const handleLoadSample = () => {
    setFormError('')
    setDraft({
      ...SAMPLE_STUDENT_PROFILE,
      updatedAt: new Date().toISOString(),
    })
    onSaveProfile({
      ...SAMPLE_STUDENT_PROFILE,
      updatedAt: new Date().toISOString(),
    })
    onShowToast('Example student profile loaded.', 'info')
  }

  const handleResetForm = () => {
    const empty = {
      fullName: '',
      educationLevel: '',
      branch: '',
      careerGoal: '',
      interests: [],
      learningStyle: 'blended',
      learningPace: 'balanced',
      skills: {},
      updatedAt: null,
    }
    setFormError('')
    setDraft(empty)
    onSaveProfile(empty)
    onShowToast('Profile cleared.', 'info')
  }

  return (
    <form className="stack-lg page-enter" onSubmit={handleSubmit}>
      {formError && (
        <div className="alert-banner error" role="alert">
          <span>{formError}</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFormError('')}>
            Dismiss
          </button>
        </div>
      )}

      <Card highlight>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <UserCircle2 size={20} style={{ color: 'var(--accent-cyan)' }} />
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Profile Completeness: {completeness}%</h2>
            </div>
            <ProgressBar value={completeness} ariaLabel="Profile completeness" />
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleLoadSample}>
              <Sparkles size={14} />
              Fill Example Student
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleResetForm}>
              <RotateCcw size={14} />
              Clear
            </button>
            <button type="submit" className="btn btn-primary btn-sm" disabled={isSaving}>
              {isSaving ? <Loader2 size={14} style={{ animation: 'spinSlow 1s linear infinite' }} /> : <Save size={14} />}
              {isSaving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </div>
      </Card>

      <div className="grid-2">
        <Card className="stack-md">
          <CardHeader
            title="Academic & Career Identity"
            subtitle="Used to tailor recommendations and roadmap context"
          />

          <div className="field-group">
            <label className="field-label" htmlFor="fullName">Full Name *</label>
            <input
              id="fullName"
              className="input"
              placeholder="e.g., Sinchana Prabhu"
              value={draft.fullName}
              onChange={(e) => setDraft((p) => ({ ...p, fullName: e.target.value }))}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="educationLevel">Education Level *</label>
            <select
              id="educationLevel"
              className="select"
              value={draft.educationLevel}
              onChange={(e) => setDraft((p) => ({ ...p, educationLevel: e.target.value }))}
            >
              <option value="">Select education level...</option>
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="branch">Branch / Degree / Major</label>
            <input
              id="branch"
              className="input"
              placeholder="e.g., B.E. Computer Science & Engineering"
              value={draft.branch}
              onChange={(e) => setDraft((p) => ({ ...p, branch: e.target.value }))}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="careerGoal">Career Goal</label>
            <textarea
              id="careerGoal"
              className="textarea"
              placeholder="Describe the role, timeline, or outcome you are working toward..."
              value={draft.careerGoal}
              onChange={(e) => setDraft((p) => ({ ...p, careerGoal: e.target.value }))}
            />
          </div>
        </Card>

        <Card className="stack-md">
          <CardHeader
            title="Interests & Learning Preferences"
            subtitle="Shapes career ranking and weekly roadmap cadence"
          />

          <div className="field-group">
            <span className="field-label">Technology Interests ({draft.interests.length} selected)</span>
            <div className="chip-grid">
              {INTEREST_TOPICS.map((topic) => {
                const selected = draft.interests.includes(topic)
                return (
                  <button
                    key={topic}
                    type="button"
                    className={`chip-btn ${selected ? 'selected' : ''}`}
                    onClick={() => toggleInterest(topic)}
                  >
                    {selected && <Check size={13} />}
                    {topic}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="learningStyle">Preferred Learning Style</label>
            <select
              id="learningStyle"
              className="select"
              value={draft.learningStyle}
              onChange={(e) => setDraft((p) => ({ ...p, learningStyle: e.target.value }))}
            >
              {LEARNING_STYLES.map((style) => (
                <option key={style.id} value={style.id}>
                  {style.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <span className="field-label">Weekly Commitment Pace</span>
            <div className="stack-sm">
              {LEARNING_PACES.map((pace) => {
                const active = draft.learningPace === pace.id
                return (
                  <button
                    key={pace.id}
                    type="button"
                    className={`chip-btn ${active ? 'selected' : ''}`}
                    style={{ justifyContent: 'space-between', borderRadius: 10, padding: '10px 14px' }}
                    onClick={() => setDraft((p) => ({ ...p, learningPace: pace.id }))}
                  >
                    <span>{pace.label}</span>
                    {active && <Badge variant="blue">Active</Badge>}
                  </button>
                )
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Current Skills Inventory */}
      <Card className="stack-md">
        <CardHeader
          title="Current Technical Skills"
          subtitle="Add your skills and rate proficiency from 1 (Beginner) to 5 (Expert)"
          action={<Badge variant="blue">{activeSkillIds.length} skills added</Badge>}
        />

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            className="input"
            style={{ maxWidth: 260 }}
            placeholder="Filter skill catalog..."
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
          />
          <select
            className="select"
            style={{ flex: 1, minWidth: 220 }}
            value={selectedSkillToAdd}
            onChange={(e) => setSelectedSkillToAdd(e.target.value)}
          >
            <option value="">Choose a skill to add ({availableSkills.length} remaining)...</option>
            {availableSkills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.category})
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!selectedSkillToAdd}
            onClick={() => handleAddSkill()}
          >
            <Plus size={16} />
            Add Skill
          </button>
        </div>

        {activeSkillIds.length === 0 ? (
          <div style={{ padding: 20, borderRadius: 12, border: '1px dashed var(--border-medium)', color: 'var(--text-muted)', textAlign: 'center', fontSize: 13.5 }}>
            No skills added yet. Pick skills from the selector above to start mapping your career readiness.
          </div>
        ) : (
          <div className="grid-2">
            {activeSkillIds.map((skillId) => {
              const level = draft.skills[skillId] || 1
              return (
                <div
                  key={skillId}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 12,
                    background: 'rgba(8, 14, 34, 0.72)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{getSkillName(skillId)}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {getSkillCategory(skillId)} · {SKILL_LEVEL_LABELS[level]} ({level}/5)
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleRemoveSkill(skillId)}
                      aria-label={`Remove ${getSkillName(skillId)}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleSkillLevel(skillId, num)}
                        className={`chip-btn ${level === num ? 'selected' : ''}`}
                        style={{ flex: 1, justifyContent: 'center', padding: '6px 0', borderRadius: 8 }}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </form>
  )
}
