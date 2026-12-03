import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { Sidebar } from './Sidebar'

// テストの見本: 画面に期待する要素が表示されているかを確認する
describe('Sidebar', () => {
  it('各ページへのリンクが表示される', () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('link', { name: 'ダッシュボード' }),
    ).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: '設備一覧' })).toHaveAttribute(
      'href',
      '/equipment',
    )
    expect(screen.getByRole('link', { name: 'アラート' })).toHaveAttribute(
      'href',
      '/alerts',
    )
  })
})
