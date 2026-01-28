import { useState } from "react";
import { IconSearch, IconBell, IconSun, IconMoon, IconX, IconCheck } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";

export function Header() {
    const { user } = useApp();
    const { theme, toggleTheme } = useTheme();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showMobileSearch, setShowMobileSearch] = useState(false);

    // Mock Notifications
    const notifications = [
        { id: 1, title: "New Order #PO-092", time: "5m ago", unread: true },
        { id: 2, title: "Request Approved", time: "1h ago", unread: true },
        { id: 3, title: "System Update Scheduled", time: "3h ago", unread: false },
    ];

    return (
        <header className="w-full bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-700 p-4 md:px-8 py-3 flex items-center justify-between sticky top-0 z-20">

            {/* Mobile Search Toggle Overlay */}
            {showMobileSearch ? (
                <div className="absolute inset-0 bg-white dark:bg-neutral-900 z-30 flex items-center px-4 md:hidden">
                    <IconSearch className="h-5 w-5 text-neutral-400 mr-3" />
                    <input
                        type="text"
                        autoFocus
                        className="flex-1 bg-transparent border-none text-sm text-neutral-900 dark:text-white focus:ring-0 placeholder-neutral-400 outline-none"
                        placeholder="Search..."
                    />
                    <button onClick={() => setShowMobileSearch(false)} className="p-2 text-neutral-500">
                        <IconX className="h-5 w-5" />
                    </button>
                </div>
            ) : null}

            {/* Desktop Search Bar */}
            <div className="flex-1 max-w-xl hidden md:flex">
                <div className="relative w-full group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-400 group-focus-within:text-indigo-500 transition-colors">
                        <IconSearch className="h-5 w-5" />
                    </div>
                    <input
                        type="text"
                        className="block w-full p-2.5 pl-10 text-sm text-neutral-900 border border-neutral-200 rounded-full bg-neutral-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-neutral-800 dark:border-neutral-700 dark:placeholder-neutral-400 dark:text-white transition-all outline-none"
                        placeholder="Search requisitions, suppliers, POs..."
                    />
                </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 md:gap-6 ml-auto">

                {/* Mobile Search Icon */}
                <button
                    onClick={() => setShowMobileSearch(true)}
                    className="md:hidden p-2 rounded-full text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                >
                    <IconSearch className="h-5 w-5" />
                </button>

                {/* Role Badge */}
                {user?.role && (
                    <span className="hidden md:inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10 dark:bg-indigo-400/10 dark:text-indigo-400 dark:ring-indigo-400/20 uppercase tracking-wider">
                        {user.role}
                    </span>
                )}

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800 transition-colors"
                >
                    {theme === 'dark' ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" />}
                </button>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative p-2 rounded-full text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <IconBell className="h-5 w-5" />
                        <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setShowNotifications(false)}
                            />
                            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-neutral-900 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden z-20">
                                <div className="p-3 border-b border-neutral-200 dark:border-neutral-700 flex justify-between items-center">
                                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">Notifications</h3>
                                    <span className="text-xs text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">Mark all read</span>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className={`p-3 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors flex gap-3 ${notif.unread ? 'bg-indigo-50/50 dark:bg-indigo-900/10' : ''}`}>
                                            <div className="mt-1 flex-shrink-0">
                                                <div className="h-2 w-2 rounded-full bg-indigo-500 mt-1.5" style={{ opacity: notif.unread ? 1 : 0 }} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-neutral-800 dark:text-neutral-200 font-medium">{notif.title}</p>
                                                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{notif.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-2 text-center bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700">
                                    <button className="text-xs text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 font-medium">
                                        View All Activity
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* User Profile */}
                <Link to="/profile" className="flex items-center gap-3 pl-2 md:pl-4 border-l border-neutral-200 dark:border-neutral-700 hover:opacity-80 transition-opacity">
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white leading-none">{user?.name || "Guest"}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 lowercase">{user?.username || "guest"}@chainin.local</p>
                    </div>
                    <div className="h-8 w-8 md:h-9 md:w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px]">
                        <div className="h-full w-full rounded-full bg-white dark:bg-neutral-800 flex items-center justify-center">
                            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-tr from-indigo-500 to-purple-500 text-sm">
                                {user?.name?.charAt(0) || "U"}
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
        </header>
    );
}
