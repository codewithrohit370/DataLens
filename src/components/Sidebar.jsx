
import {
    House,
    Layers,
    Upload,
    Table2,
    ChartColumnIncreasing,
    LayoutDashboard,
    Download,
    Settings,
    CircleHelp,
    Database
} from "lucide-react";

const menuItems = [
    { name: "Dashboard", icon: House },
    { name: "Datasets", icon: Layers },
    { name: "Import Data", icon: Upload },
    { name: "Data Explorer", icon: Table2 },
    { name: "Visualize", icon: ChartColumnIncreasing },
    { name: "My Dashboards", icon: LayoutDashboard },
    { name: "Exports", icon: Download }
];

export function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
    return (
        <>
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <aside
                className={`
        fixed left-0 top-0 z-50
        flex h-dvh w-64 sm:w-52  lg:w-64 shrink-0 flex-col
        border-r border-slate-200 bg-white pt-3 
        transition-transform duration-300 ease-in-out
        overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
        lg:sticky lg:h-screen lg:translate-x-0
        ${isSidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"}
    `}
            >

                <div className="flex h-20 items-center gap-3 px-6 relative">
                    <div className="rounded-xl text-white">
                        <img src="/public/DataLens D Chart Logo.png" alt="Logo" className="w-24" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 absolute right-11">
                        DataLens
                    </h1>
                </div>

                <nav className="flex-1 space-y-2 px-4 py-7">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${item.name === "Dashboard"
                                ? "bg-green-600 text-white"
                                : "text-slate-700 hover:bg-green-100 hover:text-green-600"
                                }`}
                        >
                            <item.icon size={21} />
                            {item.name}
                        </button>
                    ))}

                    <hr className="my-5 border-slate-200" />

                    <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm text-slate-700 hover:bg-slate-100">
                        <Settings size={21} />
                        Settings
                    </button>

                    <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm text-slate-700 hover:bg-slate-100">
                        <CircleHelp size={21} />
                        Help & Docs
                    </button>
                </nav>

                <div className="m-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                    <div className="flex items-center gap-2">
                        <Database size={20} className="text-indigo-600" />
                        <h3 className="text-sm font-semibold">
                            Local Storage
                        </h3>
                    </div>

                    <p className="my-3 text-xs text-slate-500">
                        1.8 MB of 50 MB used
                    </p>

                    <div className="h-2 rounded-full bg-indigo-100">
                        <div className="h-full w-[4%] rounded-full bg-indigo-600" />
                    </div>
                </div>

            </aside>

        </>
    )

}
