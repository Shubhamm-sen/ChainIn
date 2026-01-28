import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export default function PurchaseOrderList() {
    const { user, orders, requests, approveRequest, rejectRequest } = useApp();

    const isEmployee = user?.role === 'EMPLOYEE';
    const isManager = user?.role === 'MANAGER';
    const isAdmin = user?.role === 'ADMIN';

    // Filter requests for Employee
    const displayedRequests = isEmployee
        ? requests.filter(r => r.requester === user?.name)
        : requests;

    return (
        <Layout>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                        {isEmployee ? 'My Requests' : 'Order Management'}
                    </h2>
                    <p className="text-slate-500 dark:text-neutral-400 text-sm">
                        {isEmployee ? 'Track your purchase requests' : 'Manage approvals and orders'}
                    </p>
                </div>
                {isEmployee && (
                    <Link to="/orders/new">
                        <Button>
                            <Plus className="mr-2 size-4" />
                            Create Request
                        </Button>
                    </Link>
                )}
            </div>

            {/* Requests Section (Visible to Employee & Manager) */}
            {(isEmployee || isManager) && (
                <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 overflow-hidden shadow-sm mb-8 transition-colors">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900/50">
                        <h3 className="font-semibold text-slate-800 dark:text-white">Purchase Requests</h3>
                    </div>
                    <table className="w-full text-left text-sm text-slate-600 dark:text-neutral-400">
                        <thead className="bg-slate-50 dark:bg-neutral-900/50 border-b border-slate-200 dark:border-neutral-700">
                            <tr>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">ID</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Requester</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Supplier</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Amount</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Status</th>
                                {isManager && <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200 text-right">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-700">
                            {displayedRequests.length === 0 ? (
                                <tr><td colSpan="6" className="px-6 py-8 text-center text-slate-400">No requests found</td></tr>
                            ) : (
                                displayedRequests.map((req) => (
                                    <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-neutral-700/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-neutral-200">{req.id}</td>
                                        <td className="px-6 py-4">{req.requester}</td>
                                        <td className="px-6 py-4">{req.supplier}</td>
                                        <td className="px-6 py-4">${req.amount}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${req.status === 'Approved' ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                req.status === 'Rejected' ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                    'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        {isManager && req.status === 'Pending' && (
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button size="sm" variant="secondary" onClick={() => rejectRequest(req.id)} className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:text-red-300">
                                                        Reject
                                                    </Button>
                                                    <Button size="sm" onClick={() => approveRequest(req.id)}>
                                                        Approve
                                                    </Button>
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Purchase Orders Section (Visible to Manager/Admin) */}
            {!isEmployee && (
                <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 overflow-hidden shadow-sm transition-colors">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900/50">
                        <h3 className="font-semibold text-slate-800 dark:text-white">Approved Purchase Orders</h3>
                    </div>
                    <table className="w-full text-left text-sm text-slate-600 dark:text-neutral-400">
                        <thead className="bg-slate-50 dark:bg-neutral-900/50 border-b border-slate-200 dark:border-neutral-700">
                            <tr>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">PO ID</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Supplier</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Date</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Amount</th>
                                <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-neutral-700">
                            {orders.map((po) => (
                                <tr key={po.id} className="hover:bg-slate-50 dark:hover:bg-neutral-700/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-neutral-200">{po.id}</td>
                                    <td className="px-6 py-4">{po.supplier}</td>
                                    <td className="px-6 py-4">{po.date}</td>
                                    <td className="px-6 py-4">${po.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                            {po.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </Layout>
    );
}
