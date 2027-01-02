export function DataSetOverview({ recentDatasets, maxRows }) {
    return (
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
    )
}