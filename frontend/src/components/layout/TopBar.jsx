import React from 'react'
import { Menu, Target, User } from 'lucide-react'

const PAGE_META = {
  dashboard: {
    title: 'Career Command Center',
    subtitle: 'Your Future. Your Skills. Your Direction.',
  },
  profile: {
    title: 'Student Profile',
    subtitle: 'Configure your academic background, skills, interests, and learning preferences.',
  },
  discovery: {
    title: 'Career Discovery & Comparison',
    subtitle: 'Explore technology career paths and compare skill requirements side by side.',
  },
  assessment: {
    title: 'Interactive Skill Assessment',
    subtitle: 'Benchmark your technical concepts, calibrate skill levels, and surface real gaps.',
  },
  roadmap: {
    title: 'Personalized Career Roadmap',
    subtitle: 'Structured stages, weekly goals, skill milestones, and portfolio projects.',
  },
  analytics: {
    title: 'Skill & Readiness Analytics',
    subtitle: 'Visual breakdown of skill proficiency, stage progress, and project execution.',
  },
  settings: {
    title: 'Workspace & Preferences',
    subtitle: 'Manage local persistence, study cadence, and interface preferences.',
  },
}

export function TopBar({
  activePage,
  onOpenMobileMenu,
  profileName,
  activeCareer,
  onNavigate,
}) {
  const meta = PAGE_META[activePage] || PAGE_META.dashboard

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={19} />
        </button>
        <div>
          <h1 className="topbar-title">{meta.title}</h1>
          <p className="topbar-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="topbar-right">
        {activeCareer && (
          <button
            type="button"
            className="topbar-pill topbar-pill-hide-sm"
            onClick={() => onNavigate('roadmap')}
            title="View active career roadmap"
          >
            <span className="topbar-pill-dot" />
            <Target size={14} style={{ color: 'var(--accent-cyan)' }} />
            <span>{activeCareer.title}</span>
          </button>
        )}

        <button
          type="button"
          className="topbar-pill"
          onClick={() => onNavigate('profile')}
          title="Open Student Profile"
        >
          <User size={14} style={{ color: 'var(--accent-violet)' }} />
          <span>{profileName?.trim() || 'Set Up Profile'}</span>
        </button>
      </div>
    </header>
  )
}
