
import { Menu, Search, Sun, Bell } from "lucide-react";

export function Navbar() {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-7">

            <div className="flex items-center gap-6">
                <button aria-label="Open menu" className="text-slate-700">
                    <Menu size={24} />
                </button>

                <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 md:flex">
                    <Search size={20} className="text-slate-500" />

                    <input
                        type="text"
                        placeholder="Search datasets, charts..."
                        className="w-48 bg-transparent text-sm outline-none xl:w-80"
                    />

                    <kbd className="rounded-md bg-slate-200 px-2 py-1 text-xs text-slate-600">
                        Ctrl + K
                    </kbd>
                </div>
            </div>

            <div className="flex items-center gap-5">

                <button aria-label="Toggle theme" className="text-slate-700">
                    <Sun size={23} />
                </button>

                <button aria-label="Notifications" className="relative text-slate-700">
                    <Bell size={23} />
                    <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                </button>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
                    R
                </div>

            </div>
        </header>
    );
}
