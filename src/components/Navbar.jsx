
import { Menu, Search,} from "lucide-react";

export function Navbar({setIsSidebarOpen}) {


    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-7 ">

            <div className="flex items-center gap-6">
                <button aria-label="Open menu" className="text-slate-700" onClick={()=>{setIsSidebarOpen(prev=> !prev)}} >
                    <Menu size={24} />
                </button>

            </div>

            <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 md:flex">
                <Search size={20} className="text-slate-500" />

                <input
                    type="text"
                    placeholder="Search datasets, charts..."
                    className="w-96 bg-transparent text-sm outline-none xl:w-80"
                />

            </div>

            <div className="flex items-center gap-10">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 font-semibold text-white">
                    R
                </div>

            </div>
        </header>
    );
}
