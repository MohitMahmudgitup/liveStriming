import { Outlet } from "react-router"
import { Suspense, useState } from "react"
import Sidebar from "./Components/Sidebar"
import Loader from "./Components/Loader/Loader"
import { AppContent } from "./Components/AppContent/AppContent"
import Navbar from "./Shared/Navber"

function App() {
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  return (
    <div className="flex h-screen">

      <div className="">
        {/* Sidebar */}
        <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col ">
        {/* Navbar */}
        <Navbar setIsMobileOpen={setIsMobileOpen} />

        {/* Dynamic content */}
        <main className="flex-1 overflow-y-auto py-4 bg-blue-50 text-black">
          <Suspense fallback={<Loader />}>
            <AppContent>
              <Outlet />
            </AppContent>
          </Suspense>
        </main>
      </div>
    </div>
  )
}

export default App
