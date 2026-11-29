import React from 'react'
import {
  CheckCircle2,
  Circle,
  Compass,
  FolderGit2,
  ListChecks,
  Map,
  Rocket,
  Sparkles,
} from 'lucide-react'
import { CAREER_PATHS, LEARNING_PACES, LEARNING_STYLES } from '../data/careerCatalog'
import { Badge, Card, CardHeader, EmptyState, ProgressBar } from '../components/ui/Primitives'
import { evaluateCareerFit, evaluateRoadmap, getActiveCareer, getSkillName } from '../utils/careerEngine'

export function CareerRoadmapPage({
  state,
  onSelectCareer,
  onToggleMilestone,
  onToggleGoal,
  onUpdateProjectStatus,
  onUpdateProjectNote,
  onNavigate,
}) {
  const activeCareer = getActiveCareer(state)
  const roadmap = evaluateRoadmap(state, activeCareer)
  const fit = activeCareer ? evaluateCareerFit(activeCareer, state) : null

  const paceObj = LEARNING_PACES.find((p) => p.id === state.profile?.learningPace) || LEARNING_PACES[1]
  const styleObj = LEARNING_STYLES.find((s) => s.id === state.profile?.learningStyle) || LEARNING_STYLES[3]

  if (!activeCareer) {
    return (
      <div className="page-enter">
        <EmptyState
          icon={Map}
          title="Choose a target career to generate your roadmap"
          description="Pick one of the technology career paths below or explore detailed requirements in Career Discovery."
          action={
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('discovery')}>
                <Compass size={15} />
                Explore Career Paths
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onSelectCareer(CAREER_PATHS[0].id)}
              >
                <Sparkles size={15} />
                Start with {CAREER_PATHS[0].title}
              </button>
            </div>
          }
        />
      </div>
    )
  }

  return (
    <div className="stack-lg page-enter">
      {/* Active Roadmap Summary */}
      <Card highlight className="stack-md">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <div className="stack-sm" style={{ maxWidth: 640 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Badge variant="violet">{activeCareer.category}</Badge>
              <Badge variant="blue">{paceObj.label}</Badge>
              <Badge>{styleObj.label}</Badge>
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>{activeCareer.title} Roadmap</h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{activeCareer.description}</p>
          </div>

          <div style={{ minWidth: 230 }}>
            <label className="field-label" htmlFor="roadmapCareerSwitch" style={{ display: 'block', marginBottom: 6 }}>
              Switch Target Career
            </label>
            <select
              id="roadmapCareerSwitch"
              className="select"
              value={activeCareer.id}
              onChange={(e) => onSelectCareer(e.target.value)}
            >
              {CAREER_PATHS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid-4">
          <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Overall Completion</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{roadmap.overallCompletionPct}%</div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Skill Milestones</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
              {roadmap.completedMilestones}/{roadmap.totalMilestones}
            </div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Weekly Goals</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
              {roadmap.completedGoals}/{roadmap.totalGoals}
            </div>
          </div>
          <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Projects Completed</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
              {roadmap.completedProjects}/{roadmap.totalProjects}
            </div>
          </div>
        </div>

        <ProgressBar value={roadmap.overallCompletionPct} ariaLabel="Overall roadmap completion" />

        {fit && fit.gaps.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 13 }}>
            <span style={{ color: 'var(--text-muted)' }}>Priority skill gaps for this track:</span>
            {fit.gaps.slice(0, 4).map((gap) => (
              <Badge key={gap.skillId} variant="warning">
                {gap.name} (Gap {gap.gap})
              </Badge>
            ))}
          </div>
        )}
      </Card>

      {/* Personalized Learning Stages */}
      {roadmap.stages.map((stage, idx) => (
        <Card key={stage.id} className="stack-md">
          <CardHeader
            title={stage.title}
            subtitle={stage.description}
            icon={Rocket}
            action={
              <Badge variant={stage.completionPct === 100 ? 'success' : 'blue'}>
                Stage {idx + 1} · {stage.completionPct}% done
              </Badge>
            }
          />
          <ProgressBar
            value={stage.completionPct}
            tone={stage.completionPct === 100 ? 'success' : 'default'}
            ariaLabel={`${stage.title} completion`}
          />

          <div className="grid-2">
            {/* Weekly Goals */}
            <div className="stack-sm">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                <ListChecks size={16} style={{ color: 'var(--accent-cyan)' }} />
                Weekly Goals
              </div>
              {stage.goals.map((goal) => (
                <button
                  key={goal.key}
                  type="button"
                  onClick={() => onToggleGoal(goal.key, goal.text)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: goal.done ? 'rgba(16, 185, 129, 0.1)' : 'rgba(8, 14, 34, 0.65)',
                    border: `1px solid ${goal.done ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)'}`,
                    textAlign: 'left',
                  }}
                >
                  {goal.done ? (
                    <CheckCircle2 size={17} style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Circle size={17} style={{ color: 'var(--text-subtle)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span
                    style={{
                      fontSize: 13.5,
                      color: goal.done ? 'var(--text-muted)' : 'var(--text-primary)',
                      textDecoration: goal.done ? 'line-through' : 'none',
                    }}
                  >
                    {goal.text}
                  </span>
                </button>
              ))}
            </div>

            {/* Skill Milestones */}
            <div className="stack-sm">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                <Sparkles size={16} style={{ color: 'var(--accent-violet)' }} />
                Skill Milestones
              </div>
              {stage.milestones.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onToggleMilestone(m.id, m.title)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: m.done ? 'rgba(16, 185, 129, 0.1)' : 'rgba(8, 14, 34, 0.65)',
                    border: `1px solid ${m.done ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)'}`,
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {m.done ? (
                      <CheckCircle2 size={17} style={{ color: 'var(--success)', flexShrink: 0 }} />
                    ) : (
                      <Circle size={17} style={{ color: 'var(--text-subtle)', flexShrink: 0 }} />
                    )}
                    <span
                      style={{
                        fontSize: 13.5,
                        color: m.done ? 'var(--text-muted)' : 'var(--text-primary)',
                        textDecoration: m.done ? 'line-through' : 'none',
                      }}
                    >
                      {m.title}
                    </span>
                  </div>
                  <Badge>{m.skillName}</Badge>
                </button>
              ))}
            </div>
          </div>

          {/* Recommended Practical Projects */}
          <div className="stack-sm" style={{ paddingTop: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
              <FolderGit2 size={16} style={{ color: 'var(--accent-blue)' }} />
              Recommended Hands-On Projects
            </div>
            {stage.projects.map((project) => (
              <div
                key={project.id}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: 'rgba(8, 14, 34, 0.78)',
                  border: '1px solid var(--border-medium)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4, flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: 15.5, fontWeight: 700 }}>{project.title}</h4>
                      <Badge variant="violet">{project.difficulty}</Badge>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{project.deliverable}</p>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                      {project.skills.map((sid) => (
                        <Badge key={sid}>{getSkillName(sid)}</Badge>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {[
                      { id: 'not-started', label: 'Not Started' },
                      { id: 'in-progress', label: 'In Progress' },
                      { id: 'completed', label: 'Completed' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        className={`chip-btn ${project.status === st.id ? 'selected' : ''}`}
                        style={{ padding: '6px 10px', fontSize: 12 }}
                        onClick={() => onUpdateProjectStatus(project.id, st.id, project.title)}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  className="input"
                  placeholder="Optional GitHub repo link or project milestone note..."
                  value={project.note}
                  onChange={(e) => onUpdateProjectNote(project.id, e.target.value)}
                />
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}
