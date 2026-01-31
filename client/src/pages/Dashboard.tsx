import { Link } from 'react-router-dom';
import { Card, Space } from 'antd';
import { routes } from '../constant/routes';
import { useSelector } from 'react-redux';
import type { AuthState } from '../types/interfaces';

interface RootState {
  auth: AuthState & { permissions?: string[] };
}

const Dashboard = () => {
  const { user, permissions } = useSelector((state: RootState) => state.auth);

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <h3>Welcome, {user?.name || 'User'} ({user?.role})</h3>

      <Space orientation="vertical" style={{ width: '100%' }}>
        <Card title="Quick Links">
          <p>
            <Link to={routes.PROFILE}>Go to Profile</Link>
          </p>
          {permissions?.includes('admin_panel') && <p><Link to={routes.ADMIN_PANEL}>Go to Admin Panel</Link></p>}
          {permissions?.includes('analytics') && <p><Link to={routes.ANALYTICS}>Go to Analytics</Link></p>}
          {permissions?.includes('reports') && <p><Link to={routes.REPORTS}>Go to Reports</Link></p>}
        </Card>
      </Space>
    </div>
  )
}

export default Dashboard