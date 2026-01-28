import { Layout } from '../components/Layout';
import { useApp } from '../context/AppContext';
import EmployeeDashboard from '../components/dashboards/EmployeeDashboard';
import ManagerDashboard from '../components/dashboards/ManagerDashboard';
import AdminDashboard from '../components/dashboards/AdminDashboard';

export default function Dashboard() {
    const { user } = useApp();

    return (
        <Layout>
            {user?.role === 'EMPLOYEE' && <EmployeeDashboard />}
            {user?.role === 'MANAGER' && <ManagerDashboard />}
            {user?.role === 'ADMIN' && <AdminDashboard />}

            {/* Fallback or if no user (should be handled by protected route, but safe to have) */}
            {!user && <div className="text-center p-8">Loading user metadata...</div>}
        </Layout>
    );
}
