import React, { useMemo, useState } from 'react'
import { CheckCircle2, Compass, GitCompareArrows, Layers, Search, Sparkles, Target } from 'lucide-react'
import { CAREER_PATHS, SKILL_LEVEL_LABELS } from '../data/careerCatalog'
import { Badge, Card, CardHeader, EmptyState, ProgressBar } from '../components/ui/Primitives'
import { evaluateCareerFit, getRankedCareers, getSkillName } from '../utils/careerEngine'

export function CareerDiscoveryPage({
  state,
  onSelectCareer,
  onToggleComparisonCareer,
  onNavigate,
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(CAREER_PATHS.map((c) => c.category)))],
    []
  )

  const ranked = useMemo(() => getRankedCareers(state), [state])

  const filtered = useMemo(() => {
    return ranked.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.career.category === selectedCategory
      const q = searchQuery.trim().toLowerCase()
      if (!q) return matchesCat
      const skillMatch = item.skillBreakdown.some((s) =>
        s.name.toLowerCase().includes(q)
      )
      return (
        matchesCat &&
        (item.career.title.toLowerCase().includes(q) ||
          item.career.description.toLowerCase().includes(q) ||
          skillMatch)
      )
    })
  }, [ranked, searchQuery, selectedCategory])

  const comparisonList = useMemo(() => {
    const ids = state.comparisonCareerIds || []
    return ids
      .map((id) => CAREER_PATHS.find((c) => c.id === id))
      .filter(Boolean)
      .map((career) => evaluateCareerFit(career, state))
  }, [state])

  const comparisonSkillIds = useMemo(() => {
    const set = new Set()
    comparisonList.forEach((item) =>
      item.career.requiredSkills.forEach((req) => set.add(req.skillId))
    )
    return Array.from(set)
  }, [comparisonList])

  return (
    <div className="stack-lg page-enter">
      {/* Search & Category Filter */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              className="input"
              style={{ paddingLeft: 38 }}
              placeholder="Search roles or skills (e.g., Python, React, Cloud, Security)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="chip-grid">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip-btn ${selectedCategory === cat ? 'selected' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Career Cards */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No matching career paths"
          description="Try clearing your search filter or switching categories."
          action={
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('All')
              }}
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid-2">
          {filtered.map((item) => {
            const { career } = item
            const isTarget = state.selectedCareerId === career.id
            const isCompared = (state.comparisonCareerIds || []).includes(career.id)

            return (
              <Card key={career.id} highlight={isTarget} interactive className="stack-md">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                      <Badge variant="violet">{career.category}</Badge>
                      {isTarget && (
                        <Badge variant="success">
                          <CheckCircle2 size={12} /> Active Target
                        </Badge>
                      )}
                    </div>
                    <h3 style={{ fontSize: 18, fontWeight: 700 }}>{career.title}</h3>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 800, color: 'var(--accent-cyan)' }}>
                      {item.hasUserInputs ? `${item.overallMatchPct}%` : '—'}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {item.hasUserInputs ? 'Profile fit' : 'Add skills for fit'}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{career.description}</p>

                {/* Required Skills with Level Indicators */}
                <div className="stack-sm">
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Required Skills & Your Level
                  </div>
                  {item.skillBreakdown.map((skill) => (
                    <div key={skill.skillId}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
                        <span>{skill.name}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          {skill.currentLevel}/{skill.targetLevel} ({SKILL_LEVEL_LABELS[Math.round(skill.targetLevel)]})
                        </span>
                      </div>
                      <ProgressBar
                        value={skill.coveragePct}
                        tone={skill.coveragePct >= 100 ? 'success' : skill.coveragePct >= 50 ? 'default' : 'warning'}
                        ariaLabel={`${career.title} ${skill.name}`}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 6 }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${isTarget ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => {
                      onSelectCareer(career.id)
                      onNavigate('roadmap')
                    }}
                  >
                    <Target size={14} />
                    {isTarget ? 'Open Roadmap' : 'Set as Target Career'}
                  </button>

                  <button
                    type="button"
                    className={`btn btn-sm ${isCompared ? 'btn-secondary' : 'btn-ghost'}`}
                    onClick={() => onToggleComparisonCareer(career.id)}
                  >
                    <GitCompareArrows size={14} />
                    {isCompared ? 'In Comparison' : 'Compare'}
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* Career Comparison Interface */}
      <Card className="stack-md">
        <CardHeader
          title="Career Comparison Interface"
          subtitle="Compare up to 3 careers side-by-side on required skill levels and your current readiness"
          icon={GitCompareArrows}
          action={<Badge variant="blue">{comparisonList.length}/3 selected</Badge>}
        />

        {comparisonList.length < 2 ? (
          <EmptyState
            icon={Layers}
            title="Select at least 2 careers to compare"
            description="Click 'Compare' on any career cards above to inspect skill overlaps, target levels, and your personal gaps side by side."
          />
        ) : (
          <div className="table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Dimension / Skill</th>
                  {comparisonList.map((item) => (
                    <th key={item.career.id}>
                      <div style={{ color: 'var(--text-primary)', fontSize: 13 }}>{item.career.title}</div>
                      <div style={{ color: 'var(--accent-cyan)', marginTop: 3 }}>
                        {item.hasUserInputs ? `${item.overallMatchPct}% fit` : 'Unscored'}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Category</strong></td>
                  {comparisonList.map((item) => (
                    <td key={item.career.id}>{item.career.category}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Requirements Met</strong></td>
                  {comparisonList.map((item) => (
                    <td key={item.career.id}>
                      {item.metRequirements} of {item.totalRequirements} skills at target
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Roadmap Stages & Projects</strong></td>
                  {comparisonList.map((item) => {
                    const projectCount = item.career.roadmapStages.reduce(
                      (sum, st) => sum + st.projects.length,
                      0
                    )
                    return (
                      <td key={item.career.id}>
                        {item.career.roadmapStages.length} stages · {projectCount} projects
                      </td>
                    )
                  })}
                </tr>
                <tr>
                  <td><strong>Biggest Gap for You</strong></td>
                  {comparisonList.map((item) => (
                    <td key={item.career.id}>
                      {item.gaps.length > 0 ? (
                        <Badge variant="warning">
                          {item.gaps[0].name} (-{item.gaps[0].gap})
                        </Badge>
                      ) : (
                        <Badge variant="success">
                          <Sparkles size={11} /> All targets met
                        </Badge>
                      )}
                    </td>
                  ))}
                </tr>

                {comparisonSkillIds.map((skillId) => (
                  <tr key={skillId}>
                    <td>{getSkillName(skillId)}</td>
                    {comparisonList.map((item) => {
                      const req = item.skillBreakdown.find((s) => s.skillId === skillId)
                      if (!req) {
                        return (
                          <td key={item.career.id} style={{ color: 'var(--text-subtle)' }}>
                            Optional
                          </td>
                        )
                      }
                      return (
                        <td key={item.career.id}>
                          <Badge variant={req.coveragePct >= 100 ? 'success' : req.currentLevel > 0 ? 'blue' : 'default'}>
                            You {req.currentLevel} / Target {req.targetLevel}
                          </Badge>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
