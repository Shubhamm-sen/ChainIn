import { useApp } from '../../context/AppContext';
import { Users, DollarSign, ShoppingBag } from 'lucide-react';
import AdminUserManagement from './AdminUserManagement';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    ScatterChart, Scatter, ZAxis, Cell
} from 'recharts';

export default function AdminDashboard() {
    const { orders } = useApp();

    const totalSpend = orders.reduce((sum, order) => sum + order.amount, 0);
    const activeUsers = 12; // Dynamic in real app

    // Mock Data for Analytics
    const employeeStats = [
        { name: 'Rahul', requests: 15, approved: 12, rejected: 3 },
        { name: 'Rohan.', requests: 22, approved: 18, rejected: 4 },
        { name: 'Amit.', requests: 8, approved: 8, rejected: 0 },
        { name: 'Abhinav.', requests: 30, approved: 25, rejected: 5 },
    ];

    const managerActivity = [
        { name: 'Shubham', approved: 45, rejected: 5 },
        { name: 'Abhinav Singh', approved: 32, rejected: 12 },
        { name: 'Dinesh', approved: 28, rejected: 2 },
    ];

    const supplierAnalysis = [
        { name: 'IRSO GROUP', cost: 120, quality: 90, time: 2 },
        { name: 'BAnna GROUP', cost: 90, quality: 80, time: 5 },
        { name: 'Stark', cost: 150, quality: 98, time: 1 },
        { name: 'Wayne', cost: 110, quality: 88, time: 3 },
        { name: 'Cyberdyne', cost: 200, quality: 95, time: 4 },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-neutral-200">System Administration</h2>
                    <p className="text-slate-500 dark:text-neutral-400">Manage users and analyze system performance</p>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Total System Spend</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-neutral-200 mt-2">${totalSpend.toLocaleString()}</h3>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Total Orders</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-neutral-200 mt-2">{orders.length}</h3>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                    <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium">Active Users</p>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-neutral-200 mt-2">{activeUsers}</h3>
                </div>
            </div>

            {/* User Management Section */}
            <AdminUserManagement />

            {/* Analytics Section */}
            <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-neutral-200 mb-4">Detailed Analytics</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Employee Performance */}
                    <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                        <h4 className="font-medium text-slate-700 dark:text-neutral-300 mb-6">Employee Request Activity</h4>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={employeeStats} barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend />
                                    <Bar dataKey="approved" name="Approved" stackId="a" fill="#10b981" />
                                    <Bar dataKey="rejected" name="Rejected" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Manager Activity */}
                    <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm">
                        <h4 className="font-medium text-slate-700 dark:text-neutral-300 mb-6">Manager Approval Rates</h4>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={managerActivity} layout="vertical" barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                                    <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={80} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend />
                                    <Bar dataKey="approved" name="Approved" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Supplier Deep Dive */}
                    <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-slate-100 dark:border-neutral-700 shadow-sm lg:col-span-2">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="font-medium text-slate-700 dark:text-neutral-300">Supplier Analysis Matrix</h4>
                            <p className="text-xs text-slate-400">X: Cost Index | Y: Quality Score | Size: Delivery Time</p>
                        </div>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                                    <XAxis type="number" dataKey="cost" name="Cost Index" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'Cost Index (Lower is Better)', position: 'bottom', offset: 0, fill: '#94a3b8', fontSize: 12 }} />
                                    <YAxis type="number" dataKey="quality" name="Quality Score" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} label={{ value: 'Quality Score', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                                    <ZAxis type="number" dataKey="time" range={[60, 400]} name="Delivery Time" />
                                    <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Scatter name="Suppliers" data={supplierAnalysis} fill="#8884d8">
                                        {supplierAnalysis.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'][index % 5]} />
                                        ))}
                                    </Scatter>
                                </ScatterChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
