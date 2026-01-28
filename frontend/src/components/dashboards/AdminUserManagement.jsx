import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../Button';
import { Input } from '../Input';
import { Plus, UserPlus, Shield, User, Briefcase } from 'lucide-react';

export default function AdminUserManagement() {
    const { allUsers, addUser } = useApp();
    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        password: '',
        role: 'EMPLOYEE'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addUser(formData);
        setIsAdding(false);
        setFormData({ name: '', username: '', password: '', role: 'EMPLOYEE' });
    };

    const getRoleIcon = (role) => {
        if (role === 'ADMIN') return <Shield className="size-4 text-purple-500" />;
        if (role === 'MANAGER') return <Briefcase className="size-4 text-blue-500" />;
        return <User className="size-4 text-slate-500" />;
    };

    return (
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-200 dark:border-neutral-700 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900 flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-slate-800 dark:text-neutral-200">User Management</h3>
                    <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1">Manage system access and roles</p>
                </div>
                <Button size="sm" onClick={() => setIsAdding(!isAdding)}>
                    <UserPlus className="size-4 mr-2" />
                    {isAdding ? 'Cancel' : 'Add User'}
                </Button>
            </div>

            {isAdding && (
                <div className="p-6 bg-slate-50/50 dark:bg-neutral-900/50 border-b border-slate-200 dark:border-neutral-700">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <Input
                            name="name"
                            label="Full Name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            name="username"
                            label="Username"
                            placeholder="jdoe"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            name="password"
                            label="Password"
                            type="password"
                            placeholder="****"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700 dark:text-neutral-300">Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-slate-300 bg-white dark:bg-neutral-800 dark:border-neutral-700 px-3 py-2 text-sm text-slate-900 dark:text-neutral-200 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                            >
                                <option value="EMPLOYEE">Employee</option>
                                <option value="MANAGER">Manager</option>
                            </select>
                        </div>
                        <Button type="submit" className="w-full">
                            <Plus className="size-4 mr-2" /> Create
                        </Button>
                    </form>
                </div>
            )}

            <table className="w-full text-left text-sm text-slate-600 dark:text-neutral-400">
                <thead className="bg-slate-50 dark:bg-neutral-900 border-b border-slate-200 dark:border-neutral-700">
                    <tr>
                        <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Name</th>
                        <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Username</th>
                        <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200">Role</th>
                        <th className="px-6 py-3 font-semibold text-slate-900 dark:text-neutral-200 text-right">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                    {allUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-neutral-200">{user.name}</td>
                            <td className="px-6 py-4 font-mono text-xs">{user.username}</td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-neutral-300">
                                    {getRoleIcon(user.role)}
                                    {user.role}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400">
                                    Active
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
