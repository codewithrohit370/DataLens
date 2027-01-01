
import { Plus,} from "lucide-react";
import Papa from 'papaparse';
import { useRef } from "react";
import { QuickAction } from "./DashboradPage Coponents/quickAction";
import { RecentDataset } from "./DashboradPage Coponents/RecentDataset";
import { DataSetOverview } from "./DashboradPage Coponents/DataSetOverView";
import { StatisticsCard } from "./DashboradPage Coponents/StatisticsCard";




export function Dashboard({ datasets, setDatasets }) {
    const recentDatasets = [...datasets].reverse().slice(0, 5);
    const maxRows = Math.max(1, ...recentDatasets.map(item => item.rows));

    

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
            <StatisticsCard datasets={datasets}/>
            

            {/* Recent Datasets */}

            <RecentDataset recentDatasets={recentDatasets}/>

            {/* Bottom Section */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                {/* Dataset Overview */}

               <DataSetOverview recentDatasets={recentDatasets} maxRows={maxRows}/>

                {/* Quick Actions */}

                <QuickAction />

            </div>

        </main>
    );
}
