import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../Button';
import { Plus } from 'lucide-react';

export default function EmployeeDashboard() {
    const { user, requests } = useApp();

    const myRequests = requests.filter(r => r.requester === user?.name);
    const pending = myRequests.filter(r => r.status === 'Pending').length;
    const approved = myRequests.filter(r => r.status === 'Approved').length;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome back, {user?.name}</h2>
                    <p className="text-slate-500 dark:text-neutral-400">Track your purchase requests and statuses</p>
                </div>
                <Link to="/orders/new">
                    <Button>
                        <Plus className="mr-2 size-4" />
                        New Request
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm transition-colors">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Pending Requests</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">{pending}</h3>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm transition-colors">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Approved Requests</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-white mt-2">{approved}</h3>
                </div>
            </div>

            <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 overflow-hidden shadow-sm transition-colors">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800/50">
                    <h3 className="font-semibold text-slate-800 dark:text-white">Recent Requests</h3>
                </div>
                <table className="w-full text-left text-sm text-slate-600 dark:text-neutral-400">
                    <thead className="bg-slate-50 dark:bg-neutral-900/50 border-b border-slate-200 dark:border-neutral-700">
                        <tr>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-white">ID</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-white">Supplier</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-white">Amount</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-white">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-neutral-700">
                        {myRequests.slice(0, 5).map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-neutral-700/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{req.id}</td>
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
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="p-4 border-t border-slate-100 dark:border-neutral-700 text-center">
                    <Link to="/orders" className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">View All Requests &rarr;</Link>
                </div>
            </div>
        </div>
    );
}
