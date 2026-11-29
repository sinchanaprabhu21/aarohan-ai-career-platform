import React, { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { ASSESSMENT_QUESTIONS, SKILL_CATALOG, SKILL_LEVEL_LABELS } from '../data/careerCatalog'
import { Badge, Card, CardHeader, EmptyState, ProgressBar } from '../components/ui/Primitives'
import { evaluateAssessment, getActiveCareer } from '../utils/careerEngine'

export function SkillAssessmentPage({
  state,
  onSaveAssessment,
  onResetAssessment,
  onShowToast,
  onNavigate,
}) {
  const [answers, setAnswers] = useState(state.assessment?.answers || {})
  const [selfRatings, setSelfRatings] = useState(state.assessment?.selfRatings || {})
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [activeTab, setActiveTab] = useState(
    state.assessment?.submittedAt ? 'summary' : 'quiz'
  )

  const activeCareer = getActiveCareer(state)
  const evaluation = evaluateAssessment({
    ...state,
    assessment: {
      ...state.assessment,
      answers,
      selfRatings,
    },
  })

  const prioritySkillIds = activeCareer
    ? activeCareer.requiredSkills.map((r) => r.skillId)
    : SKILL_CATALOG.slice(0, 10).map((s) => s.id)

  const prioritySkills = SKILL_CATALOG.filter((s) => prioritySkillIds.includes(s.id))

  const handleSelectOption = (questionId, optionId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }))
  }

  const handleSetRating = (skillId, rating) => {
    setSelfRatings((prev) => ({ ...prev, [skillId]: rating }))
  }

  const handleSubmit = () => {
    setIsEvaluating(true)
    window.setTimeout(() => {
      onSaveAssessment({
        answers,
        selfRatings,
        submittedAt: new Date().toISOString(),
      })
      setIsEvaluating(false)
      setActiveTab('summary')
      onShowToast('Skill assessment evaluated and saved.', 'success')
    }, 320)
  }

  const handleReset = () => {
    setAnswers({})
    setSelfRatings({})
    onResetAssessment()
    setActiveTab('quiz')
    onShowToast('Assessment answers cleared.', 'info')
  }

  return (
    <div className="stack-lg page-enter">
      {/* Header Controls */}
      <Card highlight>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div className="stack-sm" style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <ClipboardCheck size={20} style={{ color: 'var(--accent-cyan)' }} />
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>
                Technical Concept Check & Skill Calibration
              </h2>
              {state.assessment?.submittedAt && <Badge variant="success">Evaluated</Badge>}
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
              {Object.keys(answers).length} of {ASSESSMENT_QUESTIONS.length} questions answered ·{' '}
              {Object.keys(selfRatings).length} skills calibrated
              {activeCareer ? ` · Aligned with ${activeCareer.title}` : ''}
            </p>
            <ProgressBar
              value={(Object.keys(answers).length / ASSESSMENT_QUESTIONS.length) * 100}
              ariaLabel="Assessment completion"
            />
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${activeTab === 'quiz' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('quiz')}
            >
              1. Questions
            </button>
            <button
              type="button"
              className={`btn btn-sm ${activeTab === 'ratings' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('ratings')}
            >
              2. Skill Rating
            </button>
            <button
              type="button"
              className={`btn btn-sm ${activeTab === 'summary' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('summary')}
            >
              3. Summary
            </button>
          </div>
        </div>
      </Card>

      {/* Tab 1: Interactive Questions */}
      {activeTab === 'quiz' && (
        <div className="stack-md">
          {ASSESSMENT_QUESTIONS.map((q, idx) => {
            const selected = answers[q.id]
            const showFeedback = Boolean(state.assessment?.submittedAt && selected)
            const isCorrect = selected === q.correctOption

            return (
              <Card key={q.id} className="stack-sm">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <Badge variant="blue">
                    Q{idx + 1} · {q.domain}
                  </Badge>
                  {showFeedback && (
                    <Badge variant={isCorrect ? 'success' : 'danger'}>
                      {isCorrect ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {isCorrect ? 'Correct' : 'Needs Review'}
                    </Badge>
                  )}
                </div>

                <h3 style={{ fontSize: 15.5, fontWeight: 600, lineHeight: 1.45 }}>{q.prompt}</h3>

                <div className="stack-sm" style={{ marginTop: 4 }}>
                  {q.options.map((opt) => {
                    const active = selected === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        className={`chip-btn ${active ? 'selected' : ''}`}
                        style={{
                          justifyContent: 'flex-start',
                          borderRadius: 10,
                          padding: '11px 14px',
                          textAlign: 'left',
                          lineHeight: 1.4,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 700,
                            marginRight: 6,
                            color: active ? '#fff' : 'var(--accent-cyan)',
                          }}
                        >
                          {opt.id.toUpperCase()}.
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    )
                  })}
                </div>

                {showFeedback && state.settings?.showExplanations && (
                  <div className="alert-banner info" style={{ marginTop: 8 }}>
                    <span>{q.explanation}</span>
                  </div>
                )}
              </Card>
            )
          })}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              <RotateCcw size={15} />
              Reset Assessment
            </button>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('ratings')}>
                Next: Calibrate Skill Ratings
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={isEvaluating || (Object.keys(answers).length === 0 && Object.keys(selfRatings).length === 0)}
                onClick={handleSubmit}
              >
                {isEvaluating ? <Loader2 size={15} style={{ animation: 'spinSlow 1s linear infinite' }} /> : <Sparkles size={15} />}
                {isEvaluating ? 'Evaluating...' : 'Save & Generate Summary'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Skill Rating Calibration */}
      {activeTab === 'ratings' && (
        <Card className="stack-md">
          <CardHeader
            title="Hands-On Skill Confidence Rating"
            subtitle={
              activeCareer
                ? `Calibrating core skills for ${activeCareer.title} (1 = Beginner, 5 = Expert)`
                : 'Rate your current hands-on fluency across foundational technology skills'
            }
          />

          <div className="grid-2">
            {prioritySkills.map((skill) => {
              const current = selfRatings[skill.id] || state.profile?.skills?.[skill.id] || 0
              return (
                <div
                  key={skill.id}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 12,
                    background: 'rgba(8, 14, 34, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{skill.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {skill.category} · {SKILL_LEVEL_LABELS[Math.round(current)]}
                      </div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                      {current}/5
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`chip-btn ${selfRatings[skill.id] === num ? 'selected' : ''}`}
                        style={{ flex: 1, justifyContent: 'center', padding: '7px 0', borderRadius: 8 }}
                        onClick={() => handleSetRating(skill.id, num)}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              disabled={isEvaluating}
              onClick={handleSubmit}
            >
              {isEvaluating ? <Loader2 size={15} style={{ animation: 'spinSlow 1s linear infinite' }} /> : <Sparkles size={15} />}
              {isEvaluating ? 'Evaluating...' : 'Save Assessment & View Summary'}
            </button>
          </div>
        </Card>
      )}

      {/* Tab 3: Assessment Summary (Strengths & Weaknesses) */}
      {activeTab === 'summary' && (
        <div className="stack-lg">
          {evaluation.answeredCount === 0 && evaluation.ratedSkillCount === 0 ? (
            <EmptyState
              icon={ClipboardCheck}
              title="No assessment data submitted yet"
              description="Answer the technical questions or rate your skill fluency to generate a verified strengths and skill-gap breakdown."
              action={
                <button type="button" className="btn btn-primary" onClick={() => setActiveTab('quiz')}>
                  Start Skill Assessment
                </button>
              }
            />
          ) : (
            <>
              <div className="grid-3">
                <Card>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Questions Answered</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>
                    {evaluation.answeredCount} / {evaluation.totalQuestions}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-subtle)', marginTop: 4 }}>
                    {evaluation.correctCount} verified correct
                  </div>
                </Card>

                <Card>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Concept Accuracy</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, color: 'var(--accent-cyan)' }}>
                    {evaluation.quizAccuracyPct}%
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-subtle)', marginTop: 4 }}>
                    Based on answered questions
                  </div>
                </Card>

                <Card>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Calibrated Skills</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, color: 'var(--accent-violet)' }}>
                    {evaluation.ratedSkillCount}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-subtle)', marginTop: 4 }}>
                    {activeCareer ? `Target: ${activeCareer.title}` : 'Across all domains'}
                  </div>
                </Card>
              </div>

              <div className="grid-2">
                <Card className="stack-sm">
                  <CardHeader
                    title="Identified Strengths"
                    subtitle="Skills meeting or approaching target proficiency"
                    icon={ShieldCheck}
                  />
                  {evaluation.strengths.length === 0 ? (
                    <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                      No high-proficiency strengths identified yet. Complete more ratings or roadmap milestones to build mastery.
                    </p>
                  ) : (
                    evaluation.strengths.map((s) => (
                      <div
                        key={s.skillId}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'rgba(16, 185, 129, 0.08)',
                          border: '1px solid rgba(16, 185, 129, 0.25)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13.5 }}>{s.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.category}</div>
                        </div>
                        <Badge variant="success">Level {s.currentLevel} / {s.targetLevel}</Badge>
                      </div>
                    ))
                  )}
                </Card>

                <Card className="stack-sm">
                  <CardHeader
                    title="Identified Weaknesses & Skill Gaps"
                    subtitle="Priority areas to focus on in your learning roadmap"
                    icon={AlertTriangle}
                  />
                  {evaluation.weaknesses.length === 0 ? (
                    <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                      No immediate skill gaps detected against your current benchmark.
                    </p>
                  ) : (
                    evaluation.weaknesses.map((w) => (
                      <div
                        key={w.skillId}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'rgba(245, 158, 11, 0.08)',
                          border: '1px solid rgba(245, 158, 11, 0.26)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13.5 }}>{w.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            Current {w.currentLevel} vs Target {w.targetLevel}
                          </div>
                        </div>
                        <Badge variant="warning">Gap: {w.gap}</Badge>
                      </div>
                    ))
                  )}
                </Card>
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('quiz')}>
                  Review / Retake Questions
                </button>
                <button type="button" className="btn btn-primary" onClick={() => onNavigate('roadmap')}>
                  Apply Gaps to Career Roadmap
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
