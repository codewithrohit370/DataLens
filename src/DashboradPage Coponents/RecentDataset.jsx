import { FileSpreadsheet , ArrowUpRight } from "lucide-react"

export function RecentDataset({recentDatasets}) {
    return (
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
    )
}