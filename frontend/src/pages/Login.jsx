import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, User, Briefcase, Shield, Key, AlertCircle } from 'lucide-react';
import { IconSun, IconMoon } from '@tabler/icons-react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useApp();
    const { theme, toggleTheme } = useTheme();
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(''); // Clear error on change
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = login(formData.username, formData.password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Invalid username or password');
        }
    };

    const roles = [
        { id: 'EMPLOYEE', label: 'Employee', icon: User, creds: 'User: temp / Pass: 1234' },
        { id: 'MANAGER', label: 'Manager', icon: Briefcase, creds: 'User: admin / Pass: admin' },
        { id: 'ADMIN', label: 'Admin', icon: Shield, creds: 'User: root / Pass: root' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 flex items-center justify-center p-4 relative transition-colors duration-300">
            {/* Theme Toggle Button */}
            <div className="absolute top-4 right-4 z-10">
                <button
                    onClick={toggleTheme}
                    className="p-2.5 rounded-full bg-white dark:bg-neutral-900 text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-neutral-800 shadow-sm border border-slate-200 dark:border-neutral-800 transition-all"
                >
                    {theme === 'dark' ? <IconSun className="size-5" /> : <IconMoon className="size-5" />}
                </button>
            </div>

            <div className="bg-white dark:bg-neutral-900 w-full max-w-4xl rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-neutral-950/50 border border-slate-100 dark:border-neutral-800 overflow-hidden flex flex-col md:flex-row transition-colors duration-300">

                {/* Login Form Section */}
                <div className="w-full md:w-1/2 p-8 md:p-12">
                    <div className="flex flex-col items-center mb-8">
                        <div className="size-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/30">
                            <Package className="text-white size-7" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome Back</h2>
                        <p className="text-slate-500 dark:text-neutral-400 mt-1">Please sign in to continue</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2 border border-red-100 dark:border-red-900/50">
                                <AlertCircle className="size-4" />
                                {error}
                            </div>
                        )}
                        <Input
                            name="username"
                            label="Username"
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            name="password"
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <Button type="submit" className="w-full">
                            Sign In
                        </Button>
                    </form>
                </div>

                {/* Info / Credentials Section */}
                <div className="w-full md:w-1/2 bg-slate-50 dark:bg-neutral-950/50 p-8 md:p-12 border-t md:border-t-0 md:border-l border-slate-100 dark:border-neutral-800 transition-colors duration-300">
                    <div className="h-full flex flex-col justify-center">
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                            <Key className="size-5 text-slate-400 dark:text-neutral-500" />
                            Demo Credentials
                        </h3>
                        <div className="space-y-4">
                            {roles.map((role) => {
                                const Icon = role.icon;
                                return (
                                    <div key={role.id} className="bg-white dark:bg-neutral-900/50 p-4 rounded-xl border border-slate-200 dark:border-neutral-800 flex items-center gap-4 transition-colors">
                                        <div className="size-10 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">
                                            <Icon className="size-5 text-slate-500 dark:text-neutral-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-gray-200">{role.label}</p>
                                            <p className="text-xs text-slate-500 dark:text-neutral-500 font-mono mt-0.5 bg-slate-50 dark:bg-neutral-800 inline-block px-1.5 py-0.5 rounded border border-slate-100 dark:border-neutral-700">
                                                {role.creds}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <p className="mt-8 text-xs text-slate-400 dark:text-neutral-600 text-center">
                            Use these credentials to test different user roles.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
