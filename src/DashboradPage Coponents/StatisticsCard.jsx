import { Database ,Table2 , ChartColumnIncreasing , LayoutDashboard } from "lucide-react";

export function StatisticsCard({datasets}) {
    const stats = [
        {
            title: "Total Datasets",
            value: datasets.length,
            icon: Database,
            description: "Imported datasets"
        },
        {
            title: "Total Records",
            value: datasets.reduce((total, item) => {
                return total + item.rows;
            }, 0),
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


    return (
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
    )
}