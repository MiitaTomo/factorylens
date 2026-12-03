import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { EquipmentListPage } from '@/pages/EquipmentListPage'
import { EquipmentDetailPage } from '@/pages/EquipmentDetailPage'
import { AlertsPage } from '@/pages/AlertsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// ルート定義。AppLayout の中の <Outlet /> に各ページが表示される
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'equipment', element: <EquipmentListPage /> },
      { path: 'equipment/:id', element: <EquipmentDetailPage /> },
      { path: 'alerts', element: <AlertsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
