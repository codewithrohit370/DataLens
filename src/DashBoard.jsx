
import {
    Plus,
    Database,
    Table2,
    ChartColumnIncreasing,
    LayoutDashboard,
    FileSpreadsheet,
    Upload,
    ArrowUpRight,
    ChevronRight
} from "lucide-react";

import Papa from 'papaparse';
import { useRef } from "react";





const quickActions = [
    { title: "Import Dataset", icon: Upload },
    { title: "Explore Data", icon: Table2 },
    { title: "Create Chart", icon: ChartColumnIncreasing }
];

export function Dashboard({ datasets, setDatasets }) {
    const recentDatasets = [...datasets].reverse().slice(0, 5);
    const maxRows = Math.max(1, ...recentDatasets.map(item => item.rows));

    const stats = [
        {
            title: "Total Datasets",
            value: datasets.length,
            icon: Database,
            description: "Imported datasets"
        },
        {
            title: "Total Records",
            value: datasets.reduce((total,item) =>{
                return total+ item.rows;
            },0),
            icon: Table2,
            description: "Across all datasets"
        },
        {
            title: "Visualizations",
            value: 0,
            icon: ChartColumnIncreasing,
            description: "Created charts"
        },
        {
            title: "Saved Dashboards",
            value: 0,
            icon: LayoutDashboard,
            description: "Your dashboards"
        }
    ];

    const fileInputRef = useRef(null);

    function importCSV(event) {

        const file = event.target.files[0];

        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: "greedy",
            dynamicTyping: true,

            complete: (result) => {

                if (result.errors.length || !result.data.length) {
                    alert("Invalid or empty CSV file");
                    return;
                }

                const newDataset = {
                    id: crypto.randomUUID(),
                    name: file.name,
                    rows: result.data.length,
                    columns: result.meta.fields.length,
                    date: new Date().toLocaleDateString(),
                    type: "CSV",
                    headers: result.meta.fields,
                    data: result.data
                };

                setDatasets(prev => [...prev, newDataset]);
            },

            error: () => {
                alert("Unable to read CSV file");
            }
        });

        event.target.value = "";
    }



    return (
        <main className="min-w-0 w-full p-4 md:p-6 space-y-6">

            {/* Dashboard Header */}

            <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <h3 className="text-3xl md:text-4xl font-bold">
                        Dashboard
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Overview of your data workspace.
                    </p>
                </div>

                <input
                    type="file"
                    accept=".csv"
                    ref={fileInputRef}
                    onChange={importCSV}
                    className="hidden"
                />

                <button
                    onClick={() => fileInputRef.current.click()}
                    className="flex items-center gap-2 px-5 py-3 bg-green-600 rounded-3xl text-white font-medium cursor-pointer"
                >
                    <Plus size={20} />
                    Import Data
                </button>
            </div>

            {/* Statistics Cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {stats.map((item) => (
                    <div
                        key={item.title}
                        className="bg-white border border-slate-200 rounded-2xl p-5"
                    >
                        <div className="flex items-center justify-between gap-2">

                            <p className="text-sm font-medium text-gray-500">
                                {item.title}
                            </p>

                            <div className="bg-green-50 text-green-600 p-3 rounded-xl">
                                <item.icon size={22} />
                            </div>

                        </div>

                        <h2 className="text-3xl font-bold mt-4 text-slate-900">
                            {item.value}
                        </h2>

                        <p className="text-sm text-gray-400 mt-2">
                            {item.description}
                        </p>
                    </div>
                ))}

            </div>

            {/* Recent Datasets */}

            <section className="bg-white border border-slate-200 rounded-2xl p-5">

                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Recent Datasets
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Your recently imported data files.
                        </p>
                    </div>

                    <button className="flex items-center gap-1 text-green-600 text-sm font-medium cursor-pointer">
                        View All
                        <ArrowUpRight size={16} />
                    </button>
                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-left whitespace-nowrap">

                        <thead className="bg-slate-50 text-sm text-gray-500">
                            <tr>
                                <th className="p-4 font-medium">Dataset Name</th>
                                <th className="p-4 font-medium">Rows</th>
                                <th className="p-4 font-medium">Columns</th>
                                <th className="p-4 font-medium">Imported Date</th>
                                <th className="p-4 font-medium">Type</th>
                            </tr>
                        </thead>

                        <tbody>

                            {recentDatasets.map((dataset) => (
                                <tr
                                    key={dataset.id}
                                    className="border-b border-slate-100 hover:bg-slate-50 text-sm"
                                >
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">

                                            <div className="bg-green-50 text-green-600 p-2 rounded-lg">
                                                <FileSpreadsheet size={20} />
                                            </div>

                                            <span className="font-medium">
                                                {dataset.name}
                                            </span>

                                        </div>
                                    </td>

                                    <td className="p-4">{dataset.rows}</td>

                                    <td className="p-4">{dataset.columns}</td>

                                    <td className="p-4 text-gray-500">
                                        {dataset.date}
                                    </td>

                                    <td className="p-4">
                                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs">
                                            CSV
                                        </span>
                                    </td>
                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* Bottom Section */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                {/* Dataset Overview */}

                <section className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-5">

                    <h2 className="text-xl font-semibold">
                        Dataset Overview
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Number of records in each dataset.
                    </p>

                    <div className="flex items-end justify-around h-64 mt-6 border-b border-slate-200 gap-4">

                        {recentDatasets.map((dataset) => (
                            <div
                                key={dataset.id}
                                className="flex flex-col items-center justify-end h-full flex-1"
                            >
                                <span className="text-sm font-medium mb-2">
                                    {dataset.rows}
                                </span>

                                <div
                                    className="w-full max-w-16 bg-green-500 hover:bg-green-600 rounded-t-lg transition-colors"
                                    style={{
                                        height: `${dataset.rows / maxRows * 80}%`
                                    }}
                                ></div>

                                <p className="text-xs text-gray-500 py-3">
                                    {dataset.name}
                                </p>
                            </div>
                        ))}

                    </div>

                </section>

                {/* Quick Actions */}

                <section className="bg-white border border-slate-200 rounded-2xl p-5">

                    <h2 className="text-xl font-semibold">
                        Quick Actions
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Get started with your data.
                    </p>

                    <div className="space-y-3 mt-6">

                        {quickActions.map((action) => (
                            <button
                                key={action.title}
                                className="flex items-center justify-between w-full border border-slate-200 rounded-xl p-4 hover:bg-green-50 hover:border-green-200 cursor-pointer transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <action.icon
                                        size={20}
                                        className="text-green-600"
                                    />

                                    <span className="text-sm font-medium">
                                        {action.title}
                                    </span>
                                </div>

                                <ChevronRight
                                    size={18}
                                    className="text-gray-400"
                                />
                            </button>
                        ))}

                    </div>

                </section>

            </div>

        </main>
    );
}
