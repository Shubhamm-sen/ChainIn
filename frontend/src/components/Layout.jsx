import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconBrandTabler, IconShoppingCart, IconArrowLeft, IconSun, IconMoon } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { Sidebar, SidebarBody, SidebarLink } from "./ui/sidebar";
import { useApp } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";
import { Header } from "./Header";

export function Layout({ children }) {
    const { logout, user } = useApp();
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);

    const links = [
        {
            label: "Dashboard",
            href: "/dashboard",
            icon: (
                <IconBrandTabler className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
            ),
        },
        {
            label: "Orders",
            href: "/orders",
            icon: (
                <IconShoppingCart className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
            ),
        },
        {
            label: "Logout",
            href: "#",
            icon: (
                <IconArrowLeft className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
            ),
            onClick: (e) => {
                e.preventDefault();
                logout();
            }
        },
    ];

    const location = useLocation();

    return (
        <div
            className={cn(
                "flex flex-col md:flex-row bg-gray-100 dark:bg-neutral-800 w-full flex-1 mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
                "h-screen"
            )}
        >
            <Sidebar open={open} setOpen={setOpen}>
                <SidebarBody className="justify-between gap-10">
                    <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
                        {open ? <Logo /> : <LogoIcon />}
                        <div className="mt-8 flex flex-col gap-2">
                            {links.map((link, idx) => (
                                <SidebarLink key={idx} link={link} onClick={link.onClick} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <SidebarLink
                            link={{
                                label: user?.name || "User Profile",
                                href: "/profile",
                                icon: (
                                    <div className="h-7 w-7 bg-neutral-300 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold text-neutral-600">
                                        {user?.name?.charAt(0) || "U"}
                                    </div>
                                ),
                            }}
                        />
                    </div>
                </SidebarBody>
            </Sidebar>
            <main className="flex-1 overflow-hidden bg-gray-50 dark:bg-neutral-900 rounded-tl-2xl border-l border-neutral-200 dark:border-neutral-700 flex flex-col">
                {location.pathname !== '/profile' && <Header />}
                <div className="flex-1 overflow-y-auto p-2 md:p-10 pt-6">
                    {children}
                </div>
            </main>
        </div>
    );
}

export const Logo = () => {
    return (
        <Link
            to="/"
            className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
        >
            <div className="h-6 w-6 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg transform rotate-6 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs" >
                    S
                </div>
            </div>
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 whitespace-pre"
            >
                Sorsi
            </motion.span>
        </Link>
    );
};

export const LogoIcon = () => {
    return (
        <Link
            to="/"
            className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
        >
            <div className="h-6 w-6 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg transform rotate-6 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs" >
                    S
                </div>
            </div>
        </Link>
    );
};
