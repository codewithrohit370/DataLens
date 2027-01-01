import { Navbar } from "./components/Navbar"
import { Sidebar } from "./components/Sidebar"
import { useEffect, useState } from "react";
import { Dashboard } from "./DashBoard";


function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [datasets, setDatasets] = useState(()=>{
    const savedDataset = localStorage.getItem('datasets')

    return savedDataset ? JSON.parse(savedDataset) : [];
  });


  useEffect(()=>{
    localStorage.setItem('datasets', JSON.stringify(datasets));
  },[datasets])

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
