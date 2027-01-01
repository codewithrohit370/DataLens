import { Navbar } from "./components/Navbar"
import { Sidebar } from "./components/Sidebar"
import { useState } from "react";
import { Dashboard } from "./DashBoard";


function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [datasets, setDatasets] = useState([]);

  return (
    <>
      <div className="flex min-h-screen">
        <Sidebar   isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}  />


        <div className="flex-1 min-w-0" >
          <Navbar setIsSidebarOpen={setIsSidebarOpen} />
          <Dashboard datasets={datasets} setDatasets={setDatasets}/>
        </div>

      </div>

    </>
  )
}

export default App
