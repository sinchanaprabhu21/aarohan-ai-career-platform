import {
  ASSESSMENT_QUESTIONS,
  CAREER_PATHS,
  SKILL_CATALOG,
} from '../data/careerCatalog.js'

const SKILL_MAP = Object.fromEntries(SKILL_CATALOG.map((s) => [s.id, s]))

export function getSkillName(skillId) {
  return SKILL_MAP[skillId]?.name || skillId
}

export function getSkillCategory(skillId) {
  return SKILL_MAP[skillId]?.category || 'General'
}

/**
 * Merges profile skills and assessment self-ratings + verified quiz performance.
 * Returns { [skillId]: number (0..5) }.
 */
export function getEffectiveSkillLevels(state) {
  const profileSkills = state.profile?.skills || {}
  const selfRatings = state.assessment?.selfRatings || {}
  const answers = state.assessment?.answers || {}
  const merged = {}

  for (const [skillId, level] of Object.entries(profileSkills)) {
    merged[skillId] = Math.max(0, Math.min(5, Number(level) || 0))
  }

  for (const [skillId, rating] of Object.entries(selfRatings)) {
    const numeric = Math.max(0, Math.min(5, Number(rating) || 0))
    if (numeric > 0) {
      merged[skillId] = merged[skillId]
        ? Math.round(((merged[skillId] + numeric) / 2) * 10) / 10
        : numeric
    }
  }

  // Factor verified quiz answers gently if submitted
  if (state.assessment?.submittedAt) {
    for (const q of ASSESSMENT_QUESTIONS) {
      const chosen = answers[q.id]
      if (!chosen) continue
      const isCorrect = chosen === q.correctOption
      const current = merged[q.skillId] || 0
      if (isCorrect && current === 0) {
        merged[q.skillId] = 3
      } else if (isCorrect && current < 4) {
        merged[q.skillId] = Math.min(5, Math.round((current + 0.5) * 10) / 10)
      } else if (!isCorrect && current > 2) {
        merged[q.skillId] = Math.max(1, Math.round((current - 0.5) * 10) / 10)
      }
    }
  }

  return merged
}

/**
 * Computes profile completeness percentage (0..100) from real fields.
 */
export function computeProfileCompleteness(profile) {
  if (!profile) return 0
  const hasStarted = Boolean(
    profile.updatedAt ||
      profile.fullName?.trim() ||
      profile.educationLevel?.trim() ||
      profile.branch?.trim() ||
      profile.careerGoal?.trim() ||
      (Array.isArray(profile.interests) && profile.interests.length > 0) ||
      Object.keys(profile.skills || {}).length > 0
  )
  if (!hasStarted) return 0

  const checks = [
    Boolean(profile.fullName?.trim()),
    Boolean(profile.educationLevel?.trim()),
    Boolean(profile.branch?.trim()),
    Boolean(profile.careerGoal?.trim()),
    Array.isArray(profile.interests) && profile.interests.length > 0,
    Object.keys(profile.skills || {}).length >= 3,
    Boolean(profile.learningStyle),
    Boolean(profile.learningPace),
  ]
  const done = checks.filter(Boolean).length
  return Math.round((done / checks.length) * 100)
}

/**
 * Evaluates a single career against the student's actual skills & interests.
 */
export function evaluateCareerFit(career, state) {
  const effectiveSkills = getEffectiveSkillLevels(state)
  const interests = state.profile?.interests || []

  let weightedScore = 0
  let totalWeight = 0
  let metRequirements = 0

  const skillBreakdown = career.requiredSkills.map((req) => {
    const current = effectiveSkills[req.skillId] || 0
    const ratio = Math.min(1, current / req.targetLevel)
    weightedScore += ratio * req.weight
    totalWeight += req.weight
    if (current >= req.targetLevel) {
      metRequirements += 1
    }
    return {
      skillId: req.skillId,
      name: getSkillName(req.skillId),
      category: getSkillCategory(req.skillId),
      currentLevel: current,
      targetLevel: req.targetLevel,
      gap: Math.max(0, Math.round((req.targetLevel - current) * 10) / 10),
      coveragePct: Math.round(ratio * 100),
    }
  })

  const skillMatchPct = totalWeight > 0 ? Math.round((weightedScore / totalWeight) * 100) : 0

  const interestMatches = career.interestTags.filter((tag) => interests.includes(tag))
  const interestScorePct =
    interests.length > 0
      ? Math.round((interestMatches.length / career.interestTags.length) * 100)
      : 0

  const hasUserInputs =
    Object.keys(effectiveSkills).length > 0 || interests.length > 0

  // Weighted composite: 78% actual skill alignment + 22% interest alignment
  const overallMatchPct = hasUserInputs
    ? Math.round(skillMatchPct * 0.78 + interestScorePct * 0.22)
    : 0

  const gaps = [...skillBreakdown]
    .filter((item) => item.gap > 0)
    .sort((a, b) => b.gap - a.gap)

  const strengths = [...skillBreakdown]
    .filter((item) => item.currentLevel > 0 && item.coveragePct >= 75)
    .sort((a, b) => b.coveragePct - a.coveragePct)

  return {
    career,
    skillMatchPct,
    interestScorePct,
    interestMatches,
    overallMatchPct,
    metRequirements,
    totalRequirements: career.requiredSkills.length,
    skillBreakdown,
    gaps,
    strengths,
    hasUserInputs,
  }
}

export function getRankedCareers(state) {
  return CAREER_PATHS.map((career) => evaluateCareerFit(career, state)).sort(
    (a, b) => b.overallMatchPct - a.overallMatchPct
  )
}

export function getActiveCareer(state) {
  if (state.selectedCareerId) {
    const found = CAREER_PATHS.find((c) => c.id === state.selectedCareerId)
    if (found) return found
  }
  const hasInputs =
    Object.keys(getEffectiveSkillLevels(state)).length > 0 ||
    (state.profile?.interests?.length || 0) > 0
  if (!hasInputs) return null
  return getRankedCareers(state)[0]?.career || null
}

/**
 * Summarizes the interactive skill assessment strictly from saved answers & ratings.
 */
export function evaluateAssessment(state) {
  const answers = state.assessment?.answers || {}
  const answeredCount = Object.keys(answers).length
  const totalQuestions = ASSESSMENT_QUESTIONS.length

  let correctCount = 0
  const domainScores = {}

  const questionResults = ASSESSMENT_QUESTIONS.map((q) => {
    const selectedOption = answers[q.id] || null
    const isAnswered = Boolean(selectedOption)
    const isCorrect = selectedOption === q.correctOption
    if (isCorrect) correctCount += 1

    if (!domainScores[q.domain]) {
      domainScores[q.domain] = { domain: q.domain, total: 0, answered: 0, correct: 0 }
    }
    domainScores[q.domain].total += 1
    if (isAnswered) domainScores[q.domain].answered += 1
    if (isCorrect) domainScores[q.domain].correct += 1

    return {
      ...q,
      skillName: getSkillName(q.skillId),
      selectedOption,
      isAnswered,
      isCorrect,
    }
  })

  const quizAccuracyPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0

  const effectiveSkills = getEffectiveSkillLevels(state)
  const ratedSkillEntries = Object.entries(effectiveSkills)
    .filter(([, level]) => level > 0)
    .map(([skillId, level]) => ({
      skillId,
      name: getSkillName(skillId),
      category: getSkillCategory(skillId),
      level,
    }))

  const activeCareer = getActiveCareer(state)
  let strengths = []
  let weaknesses = []

  if (activeCareer) {
    const fit = evaluateCareerFit(activeCareer, state)
    strengths = fit.skillBreakdown
      .filter((s) => s.currentLevel >= 3 || s.coveragePct >= 75)
      .sort((a, b) => b.coveragePct - a.coveragePct)
    weaknesses = fit.skillBreakdown
      .filter((s) => s.gap > 0)
      .sort((a, b) => b.gap - a.gap)
  } else {
    strengths = ratedSkillEntries
      .filter((s) => s.level >= 3.5)
      .sort((a, b) => b.level - a.level)
      .map((s) => ({
        ...s,
        currentLevel: s.level,
        targetLevel: 4,
        coveragePct: Math.round((s.level / 4) * 100),
      }))
    weaknesses = ratedSkillEntries
      .filter((s) => s.level < 3)
      .sort((a, b) => a.level - b.level)
      .map((s) => ({
        ...s,
        currentLevel: s.level,
        targetLevel: 4,
        gap: Math.round((4 - s.level) * 10) / 10,
      }))
  }

  return {
    answeredCount,
    totalQuestions,
    correctCount,
    quizAccuracyPct,
    submittedAt: state.assessment?.submittedAt || null,
    questionResults,
    domainBreakdown: Object.values(domainScores),
    strengths,
    weaknesses,
    ratedSkillCount: ratedSkillEntries.length,
  }
}

/**
 * Summarizes roadmap completion for the active career path.
 */
export function evaluateRoadmap(state, career) {
  if (!career) {
    return {
      career: null,
      stages: [],
      totalMilestones: 0,
      completedMilestones: 0,
      totalGoals: 0,
      completedGoals: 0,
      totalProjects: 0,
      completedProjects: 0,
      inProgressProjects: 0,
      overallCompletionPct: 0,
      upcomingActivities: [],
    }
  }

  const progress = state.roadmapProgress || {}
  const doneMilestonesMap = progress.completedMilestones || {}
  const doneGoalsMap = progress.completedGoals || {}
  const projectStatuses = progress.projectStatuses || {}

  let totalMilestones = 0
  let completedMilestones = 0
  let totalGoals = 0
  let completedGoals = 0
  let totalProjects = 0
  let completedProjects = 0
  let inProgressProjects = 0
  const upcomingActivities = []

  const stages = career.roadmapStages.map((stage, stageIndex) => {
    const milestones = stage.milestones.map((m) => {
      const done = Boolean(doneMilestonesMap[m.id])
      totalMilestones += 1
      if (done) completedMilestones += 1
      else if (upcomingActivities.length < 6) {
        upcomingActivities.push({
          id: m.id,
          type: 'Milestone',
          title: m.title,
          stageTitle: stage.title,
          skillName: getSkillName(m.skillId),
        })
      }
      return { ...m, skillName: getSkillName(m.skillId), done }
    })

    const goals = stage.weeklyGoals.map((goalText, goalIdx) => {
      const key = `${stage.id}-g${goalIdx}`
      const done = Boolean(doneGoalsMap[key])
      totalGoals += 1
      if (done) completedGoals += 1
      else if (upcomingActivities.length < 6) {
        upcomingActivities.push({
          id: key,
          type: 'Weekly Goal',
          title: goalText,
          stageTitle: stage.title,
          skillName: `Week ${stageIndex * 2 + goalIdx + 1}`,
        })
      }
      return { key, text: goalText, done }
    })

    const projects = stage.projects.map((p) => {
      const status = projectStatuses[p.id] || 'not-started'
      totalProjects += 1
      if (status === 'completed') completedProjects += 1
      else {
        if (status === 'in-progress') inProgressProjects += 1
        if (upcomingActivities.length < 6) {
          upcomingActivities.push({
            id: p.id,
            type: status === 'in-progress' ? 'Project (Active)' : 'Project',
            title: p.title,
            stageTitle: stage.title,
            skillName: p.difficulty,
          })
        }
      }
      return {
        ...p,
        status,
        note: progress.projectNotes?.[p.id] || '',
      }
    })

    const stageItems = milestones.length + goals.length + projects.length
    const stageDone =
      milestones.filter((m) => m.done).length +
      goals.filter((g) => g.done).length +
      projects.filter((p) => p.status === 'completed').length

    return {
      ...stage,
      milestones,
      goals,
      projects,
      completionPct: stageItems > 0 ? Math.round((stageDone / stageItems) * 100) : 0,
    }
  })

  const totalUnits = totalMilestones + totalGoals + totalProjects
  const doneUnits = completedMilestones + completedGoals + completedProjects
  const overallCompletionPct =
    totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0

  return {
    career,
    stages,
    totalMilestones,
    completedMilestones,
    totalGoals,
    completedGoals,
    totalProjects,
    completedProjects,
    inProgressProjects,
    overallCompletionPct,
    upcomingActivities,
  }
}

/**
 * Computes transparent Career Readiness Score (0..100) & breakdown from real state.
 */
export function computeCareerReadiness(state) {
  const profilePct = computeProfileCompleteness(state.profile)
  const activeCareer = getActiveCareer(state)
  const careerFit = activeCareer ? evaluateCareerFit(activeCareer, state) : null
  const assessment = evaluateAssessment(state)
  const roadmap = evaluateRoadmap(state, activeCareer)

  const skillAlignmentPct = careerFit ? careerFit.skillMatchPct : 0
  const assessmentProgressPct = Math.round(
    (assessment.answeredCount / assessment.totalQuestions) * 100
  )
  const assessmentScoreComponent =
    assessment.answeredCount > 0
      ? Math.round(assessmentProgressPct * 0.4 + assessment.quizAccuracyPct * 0.6)
      : 0

  const roadmapPct = roadmap.overallCompletionPct

  // Transparent weighted readiness formula:
  // Profile (15%) + Skill Alignment (40%) + Assessment (20%) + Roadmap Execution (25%)
  const score = Math.round(
    profilePct * 0.15 +
      skillAlignmentPct * 0.4 +
      assessmentScoreComponent * 0.2 +
      roadmapPct * 0.25
  )

  return {
    score,
    activeCareer,
    careerFit,
    roadmap,
    assessment,
    breakdown: [
      {
        id: 'profile',
        label: 'Profile Foundation',
        weight: '15%',
        value: profilePct,
        detail: `${profilePct}% profile fields completed`,
      },
      {
        id: 'skills',
        label: 'Target Skill Alignment',
        weight: '40%',
        value: skillAlignmentPct,
        detail: careerFit
          ? `${careerFit.metRequirements}/${careerFit.totalRequirements} target skills met`
          : 'Select a target career to measure alignment',
      },
      {
        id: 'assessment',
        label: 'Skill Assessment',
        weight: '20%',
        value: assessmentScoreComponent,
        detail: `${assessment.answeredCount}/${assessment.totalQuestions} questions (${assessment.quizAccuracyPct}% accuracy)`,
      },
      {
        id: 'roadmap',
        label: 'Roadmap & Projects',
        weight: '25%',
        value: roadmapPct,
        detail: activeCareer
          ? `${roadmap.completedMilestones}/${roadmap.totalMilestones} milestones · ${roadmap.completedProjects}/${roadmap.totalProjects} projects`
          : 'No active career roadmap selected',
      },
    ],
  }
}
