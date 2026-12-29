import { Navbar } from "./components/Navbar"
import { Sidebar } from "./components/Sidebar"
import { useState } from "react";


function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <div className="flex min-h-screen">
        <Sidebar   isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}  />


        <div className="flex-1 min-w-0" >
          <Navbar setIsSidebarOpen={setIsSidebarOpen} />
          
        </div>

      </div>

    </>
  )
}

export default App
