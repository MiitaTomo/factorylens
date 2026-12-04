import { render, screen } from '@testing-library/react'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it('errorの時「異常」と表示される', () => {
    render(<StatusBadge status="error" />)
    expect(screen.getByText('異常')).toBeInTheDocument()
  })

  it('runningの時「稼働中」と表示される', () => {
    render(<StatusBadge status="running" />)
    expect(screen.getByText('稼働中')).toBeInTheDocument()
  })

  it('idleの時「停止」と表示される', () => {
    render(<StatusBadge status="idle" />)
    expect(screen.getByText('停止')).toBeInTheDocument()
  })

  it('maintenanceの時「保守中」と表示される', () => {
    render(<StatusBadge status="maintenance" />)
    expect(screen.getByText('保守中')).toBeInTheDocument()
  })
})
