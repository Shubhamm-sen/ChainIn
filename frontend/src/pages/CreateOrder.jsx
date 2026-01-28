import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ArrowLeft, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CreateOrder() {
    const navigate = useNavigate();
    const { createRequest } = useApp();

    const [formData, setFormData] = useState({
        supplier: '',
        deliveryDate: '',
        description: '',
        quantity: '',
        unitPrice: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const amount = Number(formData.quantity) * Number(formData.unitPrice);

        createRequest({
            supplier: formData.supplier,
            date: formData.deliveryDate || new Date().toISOString().split('T')[0],
            amount: amount,
            description: formData.description,
        });

        navigate('/orders'); // Redirect to order list (which will show requests for employees)
    };

    const total = Number(formData.quantity) * Number(formData.unitPrice);

    return (
        <Layout>
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full transition-colors text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white"
                    >
                        <ArrowLeft className="size-5" />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Create Purchase Request</h2>
                        <p className="text-slate-500 dark:text-neutral-400 text-sm">Submit a new request for approval</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-slate-200 dark:border-neutral-700 p-8 transition-colors">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                name="supplier"
                                label="Supplier Name"
                                placeholder="e.g. Acme Corp"
                                value={formData.supplier}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                name="deliveryDate"
                                label="Expected Delivery"
                                type="date"
                                value={formData.deliveryDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300 mb-1.5">Description</label>
                            <textarea
                                name="description"
                                className="block w-full rounded-lg border border-slate-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm transition-colors duration-200 min-h-[100px]"
                                placeholder="Enter order details..."
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Input
                                name="quantity"
                                label="Quantity"
                                type="number"
                                placeholder="0"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                name="unitPrice"
                                label="Unit Price"
                                type="number"
                                placeholder="0.00"
                                step="0.01"
                                value={formData.unitPrice}
                                onChange={handleChange}
                                required
                            />
                            <div className="flex items-center pt-6">
                                <p className="text-lg font-semibold text-slate-800 dark:text-white">
                                    Total: ${total.toFixed(2)}
                                </p>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100 dark:border-neutral-700 flex items-center justify-end gap-3">
                            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                <Save className="mr-2 size-4" />
                                Submit Request
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
