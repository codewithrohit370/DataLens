import {
    ChartNoAxesCombined,
    Search,
    Moon,
    Menu
} from "lucide-react";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-6">

            {/* Logo Section */}
            <div className="flex items-center gap-3">

                <button className="md:hidden text-gray-600">
                    <Menu size={22} />
                </button>

                <div className="rounded-lg bg-indigo-600 p-2 text-white">
                    <ChartNoAxesCombined size={22} />
                </div>

                <h1 className="text-xl font-bold text-gray-900">
                    DataLens
                </h1>

            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">

                {/* Search Bar */}
                <div className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 md:flex">

                    <Search size={18} className="text-gray-400" />

                    <input
                        type="text"
                        placeholder="Search datasets..."
                        className="w-48 bg-transparent text-sm outline-none"
                    />

                </div>

                {/* Theme Button */}
                <button
                    aria-label="Toggle theme"
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                >
                    <Moon size={20} />
                </button>


                <button className="p-2 bg-red-400 rounded-md font-normal">Import CSV</button>
                

            </div>

        </header>
    );
}
