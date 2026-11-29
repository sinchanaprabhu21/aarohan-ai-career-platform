
const STORAGE_KEY = 'aarohan_ai_state_v1'
const API_URL = 'http://127.0.0.1:8000/api/state'

export const DEFAULT_APP_STATE = {
  version: 1,
  profile: {
    fullName: '',
    educationLevel: '',
    branch: '',
    careerGoal: '',
    interests: [],
    learningStyle: 'blended',
    learningPace: 'balanced',
    skills: {},
    updatedAt: null,
  },
  selectedCareerId: null,
  comparisonCareerIds: ['fullstack-engineer', 'ai-ml-engineer'],
  assessment: {
    answers: {},
    selfRatings: {},
    submittedAt: null,
  },
  roadmapProgress: {
    completedMilestones: {},
    completedGoals: {},
    projectStatuses: {},
    projectNotes: {},
    activityLog: [],
  },
  settings: {
    weeklyTargetHours: 12,
    compactMode: false,
    reducedMotion: false,
    showExplanations: true,
  },
}

function normalizeState(parsed) {
  return {
    ...structuredClone(DEFAULT_APP_STATE),
    ...parsed,
    profile: {
      ...DEFAULT_APP_STATE.profile,
      ...(parsed.profile || {}),
      interests: Array.isArray(parsed.profile?.interests)
        ? parsed.profile.interests : [],
      skills: parsed.profile?.skills || {},
    },
    assessment: {
      ...DEFAULT_APP_STATE.assessment,
      ...(parsed.assessment || {}),
      answers: parsed.assessment?.answers || {},
      selfRatings: parsed.assessment?.selfRatings || {},
    },
    roadmapProgress: {
      ...DEFAULT_APP_STATE.roadmapProgress,
      ...(parsed.roadmapProgress || {}),
      completedMilestones: parsed.roadmapProgress?.completedMilestones || {},
      completedGoals: parsed.roadmapProgress?.completedGoals || {},
      projectStatuses: parsed.roadmapProgress?.projectStatuses || {},
      projectNotes: parsed.roadmapProgress?.projectNotes || {},
      activityLog: Array.isArray(parsed.roadmapProgress?.activityLog)
        ? parsed.roadmapProgress.activityLog : [],
    },
    settings: {
      ...DEFAULT_APP_STATE.settings,
      ...(parsed.settings || {}),
    },
  }
}

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return { state: structuredClone(DEFAULT_APP_STATE), error: null }
    }

    return {
      state: normalizeState(JSON.parse(raw)),
      error: null,
    }
  } catch (err) {
    return {
      state: structuredClone(DEFAULT_APP_STATE),
      error: 'Unable to read saved workspace.',
    }
  }
}

export async function syncAppState() {
  const local = loadAppState()

  try {
    const response = await fetch(API_URL)

    if (!response.ok) {
      throw new Error('Backend could not load data.')
    }

    const remote = normalizeState(await response.json())
    const backendIsEmpty =
      JSON.stringify(remote) === JSON.stringify(DEFAULT_APP_STATE)

    // Preserve existing browser data when the backend database is empty.
    if (backendIsEmpty) {
      await saveAppState(local.state)
      return { state: local.state, error: null }
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(remote))
    return { state: remote, error: null }
  } catch (err) {
    return {
      state: local.state,
      error: 'Backend connection failed. Your browser data is still available.',
    }
  }
}

export async function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))

    const response = await fetch(API_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ state }),
    })

    if (!response.ok) {
      throw new Error('Backend save failed.')
    }

    return { ok: true, error: null }
  } catch (err) {
    return {
      ok: false,
      error: 'Data is saved locally, but backend synchronization failed.',
    }
  }
}

export async function clearAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)

    const response = await fetch(API_URL, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Backend reset failed.')
    }

    return { ok: true, error: null }
  } catch (err) {
    return {
      ok: false,
      error: 'Could not reset backend data. Please check the connection.',
    }
  }
}

