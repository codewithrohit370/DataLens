import { Upload , Table2 , ChartColumnIncreasing , ChevronRight } from "lucide-react";


export function QuickAction() {
    const quickActions = [
        { title: "Import Dataset", icon: Upload },
        { title: "Explore Data", icon: Table2 },
        { title: "Create Chart", icon: ChartColumnIncreasing }
    ];

    return (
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
    )
}