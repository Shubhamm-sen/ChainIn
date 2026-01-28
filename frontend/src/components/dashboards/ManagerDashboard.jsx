import { useApp } from '../../context/AppContext';
import { Button } from '../Button';
import { Check, X } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';

export default function ManagerDashboard() {
    const { requests, orders, approveRequest, rejectRequest } = useApp();

    const pendingRequests = requests.filter(r => r.status === 'Pending');
    const totalOrders = orders.length;

    // Mock Data for Charts
    const monthlyStats = [
        { month: 'Jan', orders: 12, spend: 5000 },
        { month: 'Feb', orders: 19, spend: 7500 },
        { month: 'Mar', orders: 3, spend: 2000 },
        { month: 'Apr', orders: 5, spend: 3200 },
        { month: 'May', orders: 2, spend: 1500 },
        { month: 'Jun', orders: 20, spend: 9800 },
        { month: 'Jul', orders: 25, spend: 11000 },
        { month: 'Aug', orders: 18, spend: 8500 },
        { month: 'Sep', orders: 15, spend: 7000 },
        { month: 'Oct', orders: 22, spend: 10500 },
        { month: 'Nov', orders: 30, spend: 15000 },
        { month: 'Dec', orders: 28, spend: 14000 },
    ];

    const supplierPerformance = [
        { name: 'Banna GROUP', quality: 95, delivery: 90 },
        { name: 'IRSO GROUP', quality: 85, delivery: 75 },
        { name: 'Soylent Corp', quality: 88, delivery: 95 },
        { name: 'Umbrella Corp', quality: 92, delivery: 88 },
        { name: 'Stark Ind', quality: 98, delivery: 99 },
    ];

    const topSuppliers = [
        { name: 'IRSO GROUP', value: 8000 },
        { name: 'Banna GROUP', value: 5000 },
        { name: 'Globex Inc', value: 3000 },
        { name: 'Umbrella Corp', value: 2000 },
        { name: 'Soylent Corp', value: 1000 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-neutral-200">Manager Overview</h2>
                    <p className="text-slate-500 dark:text-neutral-400">Review requests and monitor orders</p>
                </div>
            </div>

            {/* KPI Cards  row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Requests Pending</p>
                    <div className="flex items-center gap-3 mt-2">
                        <h3 className="text-3xl font-bold text-slate-800 dark:text-neutral-200">{pendingRequests.length}</h3>
                        {pendingRequests.length > 0 && <span className="bg-orange-50 dark:bg-orange-900/20 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">Action Needed</span>}
                    </div>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Total Orders YTD</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-neutral-200 mt-2">{totalOrders}</h3>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Total Spend in Rupee (Dec)</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-neutral-200 mt-2">14,000/-</h3>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Avg. Supplier Rating</p>
                    <h3 className="text-3xl font-bold text-emerald-600 mt-2">92%</h3>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

                {/* Monthly PO Trend */}
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <h3 className="font-semibold text-slate-800 dark:text-neutral-200 mb-6">Monthly Purchase Orders</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyStats}>
                                <defs>
                                    <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="orders" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorOrders)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Supplier Performance */}
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <h3 className="font-semibold text-slate-800 dark:text-neutral-200 mb-6">Supplier Performance (Quality vs Delivery)</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={supplierPerformance} barGap={0} barSize={20}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} interval={0} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="quality" name="Quality %" fill="#8884d8" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="delivery" name="On-Time %" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Products/Suppliers */}
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm lg:col-span-2">
                    <h3 className="font-semibold text-slate-800 dark:text-neutral-200 mb-6">Top Suppliers by Spend Volume</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topSuppliers} layout="vertical" barSize={30}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={100} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: 'transparent' }}
                                    formatter={(value) => `${value}/-`}
                                />
                                <Bar dataKey="value" fill="#3d3fabff" radius={[0, 4, 4, 0]} background={{ fill: '#f1f5f9' }} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>


            <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900">
                    <h3 className="font-semibold text-slate-800 dark:text-neutral-200">Pending Approvals</h3>
                </div>
                <table className="w-full text-left text-sm text-slate-600 dark:text-neutral-400">
                    <thead className="bg-slate-50 dark:bg-neutral-900 border-b border-slate-200 dark:border-neutral-700">
                        <tr>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">ID</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Requester</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Supplier</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Amount</th>
                            <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                        {pendingRequests.length === 0 ? (
                            <tr><td colSpan="5" className="px-6 py-8 text-center text-slate-400">No pending requests</td></tr>
                        ) : (
                            pendingRequests.map((req) => (
                                <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-neutral-200">{req.id}</td>
                                    <td className="px-6 py-4">{req.requester}</td>
                                    <td className="px-6 py-4">{req.supplier}</td>
                                    <td className="px-6 py-4">${req.amount}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button size="sm" variant="secondary" onClick={() => rejectRequest(req.id)} className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:bg-red-900/10 dark:hover:bg-red-900/20">
                                                <X className="mr-1 size-4" /> Reject
                                            </Button>
                                            <Button size="sm" onClick={() => approveRequest(req.id)}>
                                                <Check className="mr-1 size-4" /> Approve
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
