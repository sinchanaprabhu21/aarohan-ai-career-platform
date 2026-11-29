import React, { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { BarChart3, CheckCircle2, FolderGit2, Layers, Target } from 'lucide-react'
import { Badge, Card, CardHeader, EmptyState, ProgressBar } from '../components/ui/Primitives'
import {
  computeCareerReadiness,
  getEffectiveSkillLevels,
  getSkillName,
} from '../utils/careerEngine'

const CHART_TOOLTIP_STYLE = {
  backgroundColor: 'rgba(10, 16, 36, 0.96)',
  border: '1px solid rgba(96, 165, 250, 0.4)',
  borderRadius: 10,
  color: '#f8fafc',
  fontSize: 12.5,
}

const PIE_COLORS = ['#38bdf8', '#8b5cf6', '#10b981', '#f59e0b']

export function AnalyticsPage({ state, onNavigate }) {
  const [skillView, setSkillView] = useState('radar')
  const readiness = computeCareerReadiness(state)
  const effectiveSkills = getEffectiveSkillLevels(state)

  const skillChartData = useMemo(() => {
    if (readiness.careerFit) {
      return readiness.careerFit.skillBreakdown.map((s) => ({
        skill: s.name.length > 16 ? `${s.name.slice(0, 15)}…` : s.name,
        fullName: s.name,
        Current: s.currentLevel,
        Target: s.targetLevel,
      }))
    }
    return Object.entries(effectiveSkills)
      .filter(([, lvl]) => lvl > 0)
      .map(([id, lvl]) => ({
        skill: getSkillName(id).length > 16 ? `${getSkillName(id).slice(0, 15)}…` : getSkillName(id),
        fullName: getSkillName(id),
        Current: lvl,
        Target: 4,
      }))
  }, [readiness.careerFit, effectiveSkills])

  const stageChartData = useMemo(() => {
    return readiness.roadmap.stages.map((st, idx) => ({
      stage: `Stage ${idx + 1}`,
      title: st.title,
      Completion: st.completionPct,
      MilestonesDone: st.milestones.filter((m) => m.done).length,
      MilestonesTotal: st.milestones.length,
    }))
  }, [readiness.roadmap.stages])

  const readinessChartData = useMemo(() => {
    return readiness.breakdown.map((b) => ({
      name: b.label,
      Score: b.value,
      weight: b.weight,
    }))
  }, [readiness.breakdown])

  const allProjects = useMemo(() => {
    return readiness.roadmap.stages.flatMap((st) =>
      st.projects.map((p) => ({ ...p, stageTitle: st.title }))
    )
  }, [readiness.roadmap.stages])

  const projectPieData = useMemo(() => {
    const completed = allProjects.filter((p) => p.status === 'completed').length
    const inProgress = allProjects.filter((p) => p.status === 'in-progress').length
    const notStarted = allProjects.filter((p) => p.status === 'not-started').length
    return [
      { name: 'Completed', value: completed },
      { name: 'In Progress', value: inProgress },
      { name: 'Not Started', value: notStarted },
    ].filter((d) => d.value > 0)
  }, [allProjects])

  return (
    <div className="stack-lg page-enter">
      {/* KPI Summary Strip */}
      <div className="grid-4">
        <Card>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Readiness Score</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, color: 'var(--accent-cyan)' }}>
            {readiness.score}%
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 4 }}>
            {readiness.activeCareer ? readiness.activeCareer.title : 'No target career'}
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Skills Tracked</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>
            {Object.values(effectiveSkills).filter((v) => v > 0).length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 4 }}>
            {readiness.careerFit
              ? `${readiness.careerFit.metRequirements}/${readiness.careerFit.totalRequirements} target skills met`
              : 'From profile & assessment'}
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Roadmap Progress</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, color: 'var(--accent-violet)' }}>
            {readiness.roadmap.overallCompletionPct}%
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 4 }}>
            {readiness.roadmap.completedMilestones}/{readiness.roadmap.totalMilestones} milestones complete
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Completed Projects</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, color: 'var(--success)' }}>
            {readiness.roadmap.completedProjects} / {readiness.roadmap.totalProjects}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 4 }}>
            {readiness.roadmap.inProgressProjects} currently in progress
          </div>
        </Card>
      </div>

      {/* Skill Development Chart & Readiness Breakdown */}
      <div className="grid-2">
        <Card className="stack-md">
          <CardHeader
            title="Skill Proficiency vs Target"
            subtitle={
              readiness.activeCareer
                ? `Comparing your levels against ${readiness.activeCareer.title}`
                : 'Your recorded skill proficiency levels (1–5 scale)'
            }
            icon={Target}
            action={
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className={`chip-btn ${skillView === 'radar' ? 'selected' : ''}`}
                  style={{ padding: '4px 10px', fontSize: 12 }}
                  onClick={() => setSkillView('radar')}
                >
                  Radar
                </button>
                <button
                  type="button"
                  className={`chip-btn ${skillView === 'bar' ? 'selected' : ''}`}
                  style={{ padding: '4px 10px', fontSize: 12 }}
                  onClick={() => setSkillView('bar')}
                >
                  Bar
                </button>
              </div>
            }
          />

          {skillChartData.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title="No skill metrics to chart yet"
              description="Add skills in Student Profile or complete the Skill Assessment to visualize your skill profile."
              action={
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('profile')}>
                  Add Skills
                </button>
              }
            />
          ) : (
            <div style={{ width: '100%', height: 310 }}>
              <ResponsiveContainer>
                {skillView === 'radar' && skillChartData.length >= 3 ? (
                  <RadarChart data={skillChartData} outerRadius="72%">
                    <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fill: '#cbd5e1', fontSize: 11.5 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fill: '#64748b', fontSize: 10 }} />
                    <Radar
                      name="Your Level"
                      dataKey="Current"
                      stroke="#38bdf8"
                      fill="#38bdf8"
                      fillOpacity={0.35}
                    />
                    <Radar
                      name="Target Level"
                      dataKey="Target"
                      stroke="#a855f7"
                      fill="#a855f7"
                      fillOpacity={0.14}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                  </RadarChart>
                ) : (
                  <BarChart data={skillChartData} margin={{ top: 10, right: 12, left: -12, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.14)" />
                    <XAxis dataKey="skill" tick={{ fill: '#cbd5e1', fontSize: 11 }} interval={0} angle={-18} textAnchor="end" height={54} />
                    <YAxis domain={[0, 5]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="Current" name="Your Level" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="Target" name="Target Level" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="stack-md">
          <CardHeader
            title="Readiness Score Breakdown"
            subtitle="Weighted pillars contributing to your overall career readiness"
            icon={Layers}
          />
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={readinessChartData} layout="vertical" margin={{ top: 6, right: 20, left: 20, bottom: 6 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.14)" />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={132} tick={{ fill: '#cbd5e1', fontSize: 11.5 }} />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} formatter={(v) => [`${v}%`, 'Score']} />
                <Bar dataKey="Score" radius={[0, 6, 6, 0]}>
                  {readinessChartData.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="stack-sm">
            {readiness.breakdown.map((pillar) => (
              <div key={pillar.id} style={{ fontSize: 12.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {pillar.label} ({pillar.weight})
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>{pillar.detail}</span>
                </div>
                <ProgressBar value={pillar.value} ariaLabel={pillar.label} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Learning Progress & Completed Projects */}
      <div className="grid-2">
        <Card className="stack-md">
          <CardHeader
            title="Learning Stage Progress"
            subtitle="Completion percentage across each stage of your active roadmap"
            icon={BarChart3}
          />
          {stageChartData.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title="No active roadmap stages"
              description="Select a career path in Career Discovery to track stage-by-stage learning progress."
              action={
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('discovery')}>
                  Choose Career Path
                </button>
              }
            />
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={stageChartData} margin={{ top: 10, right: 16, left: -10, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.14)" />
                  <XAxis dataKey="stage" tick={{ fill: '#cbd5e1', fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <Tooltip contentStyle={CHART_TOOLTIP_STYLE} formatter={(v) => [`${v}%`, 'Stage Completion']} />
                  <Bar dataKey="Completion" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="stack-md">
          <CardHeader
            title="Completed Projects & Portfolio Status"
            subtitle="Hands-on project execution for your target career"
            icon={FolderGit2}
          />
          {allProjects.length === 0 ? (
            <EmptyState
              icon={FolderGit2}
              title="No projects tracked yet"
              description="Activate a career roadmap to start building and logging hands-on portfolio projects."
            />
          ) : (
            <div className="stack-md">
              {projectPieData.length > 0 && (
                <div style={{ width: '100%', height: 185 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={projectPieData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={45}
                        outerRadius={72}
                        paddingAngle={4}
                      >
                        {projectPieData.map((entry, idx) => (
                          <Cell
                            key={entry.name}
                            fill={
                              entry.name === 'Completed'
                                ? '#10b981'
                                : entry.name === 'In Progress'
                                  ? '#38bdf8'
                                  : PIE_COLORS[idx % PIE_COLORS.length]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}

              <div className="stack-sm">
                {allProjects.map((project) => (
                  <div
                    key={project.id}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'rgba(8, 14, 34, 0.65)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>{project.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {project.stageTitle} · {project.difficulty}
                      </div>
                    </div>
                    <Badge
                      variant={
                        project.status === 'completed'
                          ? 'success'
                          : project.status === 'in-progress'
                            ? 'blue'
                            : 'default'
                      }
                    >
                      {project.status === 'completed' && <CheckCircle2 size={11} />}
                      {project.status === 'completed'
                        ? 'Completed'
                        : project.status === 'in-progress'
                          ? 'In Progress'
                          : 'Not Started'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
