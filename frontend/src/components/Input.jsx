import { cn } from '../lib/utils';
import { AlertCircle } from 'lucide-react';

export function Input({ label, error, className, ...props }) {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300 mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    className={cn(
                        "block w-full rounded-lg border border-slate-300 bg-white dark:bg-neutral-800 dark:border-neutral-700 px-3 py-2 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm transition-colors duration-200",
                        error && "border-red-500 focus:border-red-500 focus:ring-red-500",
                        className
                    )}
                    {...props}
                />
                {error && (
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <AlertCircle className="h-5 w-5 text-red-500" />
                    </div>
                )}
            </div>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
}
