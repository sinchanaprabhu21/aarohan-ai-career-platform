import React, { useState } from 'react'
import { Download, RotateCcw, Settings, ShieldAlert } from 'lucide-react'
import { Badge, Card, CardHeader } from '../components/ui/Primitives'

export function SettingsPage({ state, onUpdateSettings, onResetAllData, onShowToast }) {
  const [confirmReset, setConfirmReset] = useState(false)
  const settings = state.settings || {}

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aarohan-ai-workspace-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    onShowToast('Workspace JSON exported.', 'success')
  }

  return (
    <div className="stack-lg page-enter">
      <div className="grid-2">
        <Card className="stack-md">
          <CardHeader
            title="Interface & Learning Preferences"
            subtitle="Customize workspace layout and assessment feedback"
            icon={Settings}
          />

          <div className="field-group">
            <label className="field-label" htmlFor="weeklyTargetHours">
              Weekly Study Commitment Target (hours/week)
            </label>
            <input
              id="weeklyTargetHours"
              type="number"
              min={2}
              max={60}
              className="input"
              value={settings.weeklyTargetHours ?? 12}
              onChange={(e) =>
                onUpdateSettings({
                  weeklyTargetHours: Math.max(2, Math.min(60, Number(e.target.value) || 12)),
                })
              }
            />
          </div>

          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              borderRadius: 10,
              background: 'rgba(8, 14, 34, 0.65)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>Show Assessment Explanations</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Display concept explanations after submitting answers
              </div>
            </div>
            <input
              type="checkbox"
              checked={Boolean(settings.showExplanations)}
              onChange={(e) => onUpdateSettings({ showExplanations: e.target.checked })}
            />
          </label>

          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              borderRadius: 10,
              background: 'rgba(8, 14, 34, 0.65)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>Compact Workspace Density</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Tighter padding for high-density data review
              </div>
            </div>
            <input
              type="checkbox"
              checked={Boolean(settings.compactMode)}
              onChange={(e) => onUpdateSettings({ compactMode: e.target.checked })}
            />
          </label>

          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 14px',
              borderRadius: 10,
              background: 'rgba(8, 14, 34, 0.65)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>Reduce Animations</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Minimize UI transitions and motion effects
              </div>
            </div>
            <input
              type="checkbox"
              checked={Boolean(settings.reducedMotion)}
              onChange={(e) => onUpdateSettings({ reducedMotion: e.target.checked })}
            />
          </label>
        </Card>

        <Card className="stack-md">
          <CardHeader
            title="Local Data Persistence & Backup"
            subtitle="Stage 1 stores your profile, assessment, and roadmap progress locally in your browser"
            icon={ShieldAlert}
            action={<Badge variant="blue">localStorage</Badge>}
          />

          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
            No external backend or OpenAI API calls are active in Stage 1. Every metric, match percentage, and chart is computed deterministically from your saved workspace state.
          </p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={handleExport}>
              <Download size={15} />
              Export Workspace JSON
            </button>

            {!confirmReset ? (
              <button type="button" className="btn btn-danger" onClick={() => setConfirmReset(true)}>
                <RotateCcw size={15} />
                Reset All Local Data
              </button>
            ) : (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => {
                    onResetAllData()
                    setConfirmReset(false)
                  }}
                >
                  Confirm Full Reset
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
