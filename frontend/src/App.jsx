
import React, { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import './styles/app.css'
import { SAMPLE_STUDENT_PROFILE } from './data/careerCatalog'
import { computeCareerReadiness, getActiveCareer } from './utils/careerEngine'
import {
  clearAppState,
  DEFAULT_APP_STATE,
  loadAppState,
  saveAppState,
  syncAppState,
} from './utils/storage'
import { Sidebar } from './components/layout/Sidebar'
import { TopBar } from './components/layout/TopBar'
import { DashboardPage } from './pages/DashboardPage'
import { ProfilePage } from './pages/ProfilePage'
import { CareerDiscoveryPage } from './pages/CareerDiscoveryPage'
import { SkillAssessmentPage } from './pages/SkillAssessmentPage'
import { CareerRoadmapPage } from './pages/CareerRoadmapPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { SettingsPage } from './pages/SettingsPage'

export function App() {
  const [state, setState] = useState(() => loadAppState().state)
  const [storageError, setStorageError] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toast, setToast] = useState(null)

  // Load saved data from the backend when the app starts.
  useEffect(() => {
    let cancelled = false

    async function loadData() {
      const result = await syncAppState()

      if (!cancelled) {
        setState(result.state)
        setStorageError(result.error)
        setIsLoaded(true)
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [])

  const updateAppState = (updater) => {
    setState((current) => {
      const next =
        typeof updater === 'function' ? updater(current) : updater

      saveAppState(next).then((result) => {
        if (!result.ok) {
          setStorageError(result.error)
        } else {
          setStorageError(null)
        }
      })

      return next
    })
  }

  const showToast = (message, tone = 'info') => {
    const id = Date.now()
    setToast({ id, message, tone })

    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev))
    }, 3200)
  }

  const activeCareer = getActiveCareer(state)
  const readiness = computeCareerReadiness(state)

  const handleSaveProfile = (profile) => {
    updateAppState((prev) => ({
      ...prev,
      profile,
    }))
  }

  const handleLoadSampleProfile = () => {
    updateAppState((prev) => ({
      ...prev,
      profile: {
        ...SAMPLE_STUDENT_PROFILE,
        updatedAt: new Date().toISOString(),
      },
      selectedCareerId: prev.selectedCareerId || 'ai-ml-engineer',
    }))
    showToast('Example student profile loaded.', 'info')
  }

  const handleSelectCareer = (careerId) => {
    updateAppState((prev) => ({
      ...prev,
      selectedCareerId: careerId,
    }))
    showToast('Target career updated.', 'success')
  }

  const handleToggleComparisonCareer = (careerId) => {
    updateAppState((prev) => {
      const current = prev.comparisonCareerIds || []

      if (current.includes(careerId)) {
        return {
          ...prev,
          comparisonCareerIds: current.filter((id) => id !== careerId),
        }
      }

      if (current.length >= 3) {
        showToast('Comparison supports up to 3 careers.', 'info')
        return prev
      }

      return {
        ...prev,
        comparisonCareerIds: [...current, careerId],
      }
    })
  }

  const handleSaveAssessment = (assessment) => {
    updateAppState((prev) => ({
      ...prev,
      assessment,
    }))
  }

  const handleResetAssessment = () => {
    updateAppState((prev) => ({
      ...prev,
      assessment: structuredClone(DEFAULT_APP_STATE.assessment),
    }))
  }

  const handleToggleMilestone = (milestoneId) => {
    updateAppState((prev) => {
      const current = prev.roadmapProgress?.completedMilestones || {}

      return {
        ...prev,
        roadmapProgress: {
          ...prev.roadmapProgress,
          completedMilestones: {
            ...current,
            [milestoneId]: !current[milestoneId],
          },
        },
      }
    })
  }

  const handleToggleGoal = (goalKey) => {
    updateAppState((prev) => {
      const current = prev.roadmapProgress?.completedGoals || {}

      return {
        ...prev,
        roadmapProgress: {
          ...prev.roadmapProgress,
          completedGoals: {
            ...current,
            [goalKey]: !current[goalKey],
          },
        },
      }
    })
  }

  const handleUpdateProjectStatus = (projectId, status) => {
    updateAppState((prev) => ({
      ...prev,
      roadmapProgress: {
        ...prev.roadmapProgress,
        projectStatuses: {
          ...(prev.roadmapProgress?.projectStatuses || {}),
          [projectId]: status,
        },
      },
    }))
  }

  const handleUpdateProjectNote = (projectId, note) => {
    updateAppState((prev) => ({
      ...prev,
      roadmapProgress: {
        ...prev.roadmapProgress,
        projectNotes: {
          ...(prev.roadmapProgress?.projectNotes || {}),
          [projectId]: note,
        },
      },
    }))
  }

  const handleUpdateSettings = (patch) => {
    updateAppState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }))
  }

  const handleResetAllData = async () => {
    const result = await clearAppState()

    if (!result.ok) {
      setStorageError(result.error)
      showToast('Could not reset all data.', 'info')
      return
    }

    setState(structuredClone(DEFAULT_APP_STATE))
    setStorageError(null)
    showToast('All workspace data has been reset.', 'success')
  }

  if (!isLoaded) {
    return (
      <div className="app-shell" style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
      }}>
        Loading Aarohan AI...
      </div>
    )
  }

  const shellClasses = [
    'app-shell',
    sidebarCollapsed ? 'sidebar-collapsed' : '',
    state.settings?.compactMode ? 'compact-mode' : '',
    state.settings?.reducedMotion ? 'reduced-motion' : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={shellClasses}>
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        activeCareer={activeCareer}
        readinessScore={readiness.score}
      />

      <div className="app-main">
        <TopBar
          activePage={activePage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          profileName={state.profile?.fullName}
          activeCareer={activeCareer}
          onNavigate={setActivePage}
        />

        <main className="app-content">
          {storageError && (
            <div className="alert-banner error"
              style={{ marginBottom: 20 }} role="alert">
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <AlertCircle size={16} />
                <span>{storageError}</span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setStorageError(null)}
              >
                Dismiss
              </button>
            </div>
          )}

          {activePage === 'dashboard' && (
            <DashboardPage
              state={state}
              onNavigate={setActivePage}
              onSelectCareer={handleSelectCareer}
              onLoadSampleProfile={handleLoadSampleProfile}
            />
          )}

          {activePage === 'profile' && (
            <ProfilePage
              key={state.profile?.updatedAt || 'empty'}
              profile={state.profile}
              onSaveProfile={handleSaveProfile}
              onShowToast={showToast}
            />
          )}

          {activePage === 'discovery' && (
            <CareerDiscoveryPage
              state={state}
              onSelectCareer={handleSelectCareer}
              onToggleComparisonCareer={handleToggleComparisonCareer}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'assessment' && (
            <SkillAssessmentPage
              state={state}
              onSaveAssessment={handleSaveAssessment}
              onResetAssessment={handleResetAssessment}
              onShowToast={showToast}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'roadmap' && (
            <CareerRoadmapPage
              state={state}
              onSelectCareer={handleSelectCareer}
              onToggleMilestone={handleToggleMilestone}
              onToggleGoal={handleToggleGoal}
              onUpdateProjectStatus={handleUpdateProjectStatus}
              onUpdateProjectNote={handleUpdateProjectNote}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'analytics' && (
            <AnalyticsPage state={state} onNavigate={setActivePage} />
          )}

          {activePage === 'settings' && (
            <SettingsPage
              state={state}
              onUpdateSettings={handleUpdateSettings}
              onResetAllData={handleResetAllData}
              onShowToast={showToast}
            />
          )}
        </main>
      </div>

      {toast && (
        <div className="toast-container" role="status"
          aria-live="polite">
          <div className="toast">
            {toast.tone === 'success' ? (
              <CheckCircle2 size={17}
                style={{ color: 'var(--success)', flexShrink: 0 }} />
            ) : (
              <Info size={17}
                style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
