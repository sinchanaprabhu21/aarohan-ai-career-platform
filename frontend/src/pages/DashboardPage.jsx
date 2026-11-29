import React from 'react'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FolderGit2,
  Map,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { Badge, Card, CardHeader, EmptyState, ProgressBar, ProgressRing } from '../components/ui/Primitives'
import {
  computeCareerReadiness,
  computeProfileCompleteness,
  getEffectiveSkillLevels,
  getRankedCareers,
  getSkillName,
} from '../utils/careerEngine'

export function DashboardPage({ state, onNavigate, onSelectCareer, onLoadSampleProfile }) {
  const readiness = computeCareerReadiness(state)
  const profilePct = computeProfileCompleteness(state.profile)
  const rankedCareers = getRankedCareers(state)
  const effectiveSkills = getEffectiveSkillLevels(state)
  const skillEntries = Object.entries(effectiveSkills).filter(([, level]) => level > 0)

  const hasProfileBasics = Boolean(state.profile?.fullName?.trim() || skillEntries.length > 0)
  const topRecommended = rankedCareers.slice(0, 3)

  return (
    <div className="stack-lg page-enter">
      {/* Welcome & Readiness Hero */}
      <div className="dashboard-hero-grid">
        <Card highlight className="stack-md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
            <div className="stack-sm" style={{ maxWidth: 560 }}>
              <Badge variant="violet">
                <Sparkles size={12} />
                AAROHAN AI · STAGE 1 WORKSPACE
              </Badge>
              <h2 style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.2 }}>
                {state.profile?.fullName?.trim()
                  ? `Welcome back, ${state.profile.fullName.trim()}`
                  : 'Welcome to Aarohan AI'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14.5 }}>
                {hasProfileBasics
                  ? state.profile?.careerGoal?.trim() ||
                    'Your readiness score, career recommendations, and learning roadmap update live as you assess skills and complete milestones.'
                  : 'Build your student profile, benchmark your skills in the interactive assessment, and choose a career path to unlock personalized roadmaps and analytics.'}
              </p>
            </div>

            {!hasProfileBasics && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSampleProfile}>
                <Sparkles size={14} />
                Load Example Profile
              </button>
            )}
          </div>

          <div className="grid-3" style={{ marginTop: 4 }}>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Profile Completeness</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{profilePct}%</div>
              <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 2 }}>
                {skillEntries.length} skill{skillEntries.length === 1 ? '' : 's'} tracked
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Assessment Progress</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                {readiness.assessment.answeredCount}/{readiness.assessment.totalQuestions}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 2 }}>
                {readiness.assessment.answeredCount > 0
                  ? `${readiness.assessment.quizAccuracyPct}% verified accuracy`
                  : 'Not attempted yet'}
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(8, 14, 34, 0.65)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Roadmap Execution</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                {readiness.roadmap.overallCompletionPct}%
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 2 }}>
                {readiness.roadmap.completedProjects}/{readiness.roadmap.totalProjects} projects done
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('profile')}>
              <UserCheck size={16} />
              {profilePct < 50 ? 'Complete Student Profile' : 'Update Profile'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('assessment')}>
              <ClipboardCheck size={16} />
              Take Skill Assessment
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('discovery')}>
              <Compass size={16} />
              Explore Careers
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate('roadmap')}>
              <Map size={16} />
              Open Roadmap
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate('analytics')}>
              <BarChart3 size={16} />
              Analytics
            </button>
          </div>
        </Card>

        {/* Career Readiness Score */}
        <Card className="stack-md">
          <CardHeader
            title="Career Readiness Score"
            subtitle={
              readiness.activeCareer
                ? `Measured for ${readiness.activeCareer.title}`
                : 'Select a target career to anchor your score'
            }
            icon={Target}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <ProgressRing value={readiness.score} size={136} />
            <div className="stack-sm" style={{ flex: 1, minWidth: 180 }}>
              {readiness.breakdown.map((item) => (
                <div key={item.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {item.label} <span style={{ color: 'var(--text-subtle)' }}>({item.weight})</span>
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{item.value}%</span>
                  </div>
                  <ProgressBar value={item.value} ariaLabel={item.label} />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Recommended Career Paths */}
      <Card>
        <CardHeader
          title="Recommended Career Paths"
          subtitle="Ranked strictly by your entered skills and stated interests"
          icon={Compass}
          action={
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('discovery')}>
              Compare All <ArrowRight size={14} />
            </button>
          }
        />

        {!hasProfileBasics && (state.profile?.interests?.length || 0) === 0 ? (
          <EmptyState
            icon={Compass}
            title="No skill or interest signals yet"
            description="Add your current skills and interests in your Student Profile or complete the Skill Assessment to compute real career match percentages."
            action={
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('profile')}>
                Set Skills & Interests
              </button>
            }
          />
        ) : (
          <div className="grid-3">
            {topRecommended.map((item, idx) => {
              const isSelected = readiness.activeCareer?.id === item.career.id
              return (
                <Card
                  key={item.career.id}
                  interactive
                  style={{
                    padding: 18,
                    background: isSelected ? 'rgba(30, 58, 138, 0.25)' : 'rgba(8, 14, 34, 0.6)',
                    borderColor: isSelected ? 'var(--border-accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <Badge variant={idx === 0 ? 'blue' : 'default'}>
                      {idx === 0 ? 'Top Match' : item.career.category}
                    </Badge>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      {item.overallMatchPct}% fit
                    </span>
                  </div>
                  <h4 style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 6 }}>{item.career.title}</h4>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>{item.career.tagline}</p>

                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>
                    Skills met: <strong>{item.metRequirements}</strong>/{item.totalRequirements}
                    {item.gaps.length > 0 && (
                      <span> · Top gap: {item.gaps[0].name}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ width: '100%' }}
                    onClick={() => {
                      onSelectCareer(item.career.id)
                      onNavigate('roadmap')
                    }}
                  >
                    {isSelected ? 'Open Active Roadmap' : 'Select & View Roadmap'}
                  </button>
                </Card>
              )
            })}
          </div>
        )}
      </Card>

      {/* Skill Progress Overview & Upcoming Learning Activities */}
      <div className="grid-2">
        <Card>
          <CardHeader
            title="Skill Progress Overview"
            subtitle={
              readiness.careerFit
                ? `Current proficiency vs ${readiness.activeCareer.title} targets`
                : 'Skills recorded from your profile and assessment'
            }
            icon={TrendingUp}
            action={
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('assessment')}>
                Calibrate <ArrowRight size={14} />
              </button>
            }
          />

          {readiness.careerFit ? (
            <div className="stack-sm">
              {readiness.careerFit.skillBreakdown.slice(0, 6).map((skill) => (
                <div key={skill.skillId}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                    <span>{skill.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {skill.currentLevel} / {skill.targetLevel}
                    </span>
                  </div>
                  <ProgressBar
                    value={skill.coveragePct}
                    tone={skill.coveragePct >= 100 ? 'success' : skill.coveragePct < 50 ? 'warning' : 'default'}
                    ariaLabel={`${skill.name} progress`}
                  />
                </div>
              ))}
            </div>
          ) : skillEntries.length > 0 ? (
            <div className="stack-sm">
              {skillEntries.slice(0, 6).map(([skillId, level]) => (
                <div key={skillId}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                    <span>{getSkillName(skillId)}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{level} / 5</span>
                  </div>
                  <ProgressBar value={(level / 5) * 100} ariaLabel={getSkillName(skillId)} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={TrendingUp}
              title="No skills tracked yet"
              description="Rate your current skills in Student Profile or take the Skill Assessment to monitor proficiency progress."
              action={
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('profile')}>
                  Add Skills
                </button>
              }
            />
          )}
        </Card>

        <Card>
          <CardHeader
            title="Upcoming Learning Activities"
            subtitle={
              readiness.activeCareer
                ? `Next uncompleted actions in ${readiness.activeCareer.title}`
                : 'Select a target career to generate your action queue'
            }
            icon={FolderGit2}
            action={
              readiness.activeCareer && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('roadmap')}>
                  Full Roadmap <ArrowRight size={14} />
                </button>
              )
            }
          />

          {!readiness.activeCareer ? (
            <EmptyState
              icon={Map}
              title="No active roadmap"
              description="Choose a target career in Career Discovery to unlock stage milestones, weekly goals, and portfolio projects."
              action={
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('discovery')}>
                  Choose Career Path
                </button>
              }
            />
          ) : readiness.roadmap.upcomingActivities.length === 0 ? (
            <EmptyState
              icon={CheckCircle2}
              title="All roadmap activities completed!"
              description="You have finished every milestone, weekly goal, and project for this career track."
              action={
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('analytics')}>
                  View Analytics
                </button>
              }
            />
          ) : (
            <div className="stack-sm">
              {readiness.roadmap.upcomingActivities.map((act) => (
                <div
                  key={act.id}
                  style={{
                    padding: '11px 13px',
                    borderRadius: 10,
                    background: 'rgba(8, 14, 34, 0.65)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                      <Badge variant={act.type.includes('Project') ? 'violet' : 'blue'}>{act.type}</Badge>
                      <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>{act.skillName}</span>
                    </div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{act.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{act.stageTitle}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onNavigate('roadmap')}
                    aria-label={`Open ${act.title}`}
                  >
                    Go
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
