import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Save, UserCircle } from 'lucide-react';

export default function UserProfile() {
    const { user, updateUser } = useApp();
    const [formData, setFormData] = useState({
        name: '',
        password: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                password: ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Only update fields that are not empty
        const updates = {};
        if (formData.name) updates.name = formData.name;
        if (formData.password) updates.password = formData.password; // In a real app, this would be handled securely

        updateUser(updates);
        alert("Profile updated successfully!"); // Simple feedback
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <div className="size-16 rounded-full bg-slate-200 dark:bg-neutral-800 flex items-center justify-center">
                        <UserCircle className="size-10 text-slate-400 dark:text-neutral-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-neutral-200">User Profile</h2>
                        <p className="text-slate-500 dark:text-neutral-400">Manage your account settings</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300 mb-1.5">Role</label>
                            <div className="px-3 py-2 bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg text-slate-500 dark:text-neutral-400 text-sm">
                                {user?.role}
                            </div>
                            <p className="text-xs text-slate-400 mt-1">Role cannot be changed.</p>
                        </div>

                        <Input
                            name="name"
                            label="Display Name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                        />

                        <Input
                            name="password"
                            label="New Password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter new password to change"
                        />

                        <div className="pt-4 flex justify-end">
                            <Button type="submit">
                                <Save className="mr-2 size-4" />
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
