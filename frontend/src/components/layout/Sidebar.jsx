import React from 'react'
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  LayoutDashboard,
  Map,
  Settings,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'Workspace' },
  { id: 'profile', label: 'Student Profile', icon: UserCircle2, section: 'Workspace' },
  { id: 'discovery', label: 'Career Discovery', icon: Compass, section: 'Intelligence' },
  { id: 'assessment', label: 'Skill Assessment', icon: ClipboardCheck, section: 'Intelligence' },
  { id: 'roadmap', label: 'Career Roadmap', icon: Map, section: 'Execution' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, section: 'Execution' },
  { id: 'settings', label: 'Settings', icon: Settings, section: 'System' },
]

export function Sidebar({
  activePage,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  activeCareer,
  readinessScore,
}) {
  const sections = ['Workspace', 'Intelligence', 'Execution', 'System']

  const handleSelect = (pageId) => {
    onNavigate(pageId)
    onCloseMobile()
  }

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />}
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <Sparkles size={19} />
            </div>
            {!collapsed && (
              <div className="brand-text">
                <span className="brand-title">AAROHAN AI</span>
                <span className="brand-tagline">Your Future. Your Direction.</span>
              </div>
            )}
          </div>

          <button
            type="button"
            className="sidebar-toggle"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          {mobileOpen && (
            <button
              type="button"
              className="mobile-menu-btn"
              style={{ display: 'grid' }}
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          {sections.map((section) => {
            const items = NAV_ITEMS.filter((item) => item.section === section)
            return (
              <React.Fragment key={section}>
                {!collapsed && <div className="nav-section-label">{section}</div>}
                {items.map((item) => {
                  const Icon = item.icon
                  const isActive = activePage === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`nav-item ${isActive ? 'active' : ''}`}
                      onClick={() => handleSelect(item.id)}
                      title={collapsed ? item.label : undefined}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon size={18} style={{ flexShrink: 0 }} />
                      {!collapsed && <span>{item.label}</span>}
                      {!collapsed && item.id === 'dashboard' && (
                        <span className="nav-item-badge">{readinessScore}%</span>
                      )}
                    </button>
                  )
                })}
              </React.Fragment>
            )
          })}
        </nav>

        {!collapsed && (
          <div className="sidebar-footer">
            <div className="sidebar-career-card">
              <div className="sidebar-career-label">Active Target Path</div>
              <div className="sidebar-career-title">
                {activeCareer ? activeCareer.title : 'Not selected yet'}
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 10, width: '100%' }}
                onClick={() => handleSelect('discovery')}
              >
                {activeCareer ? 'Switch / Compare' : 'Choose Career Path'}
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
