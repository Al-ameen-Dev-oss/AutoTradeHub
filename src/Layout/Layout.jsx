import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./SideBar";
import Footer from "./Footer";
import Slider from "./Slider";

function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-slate-900 transition-colors duration-300">

      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">

        <Navbar setIsOpen={setIsOpen} />

        <main className="flex-1 overflow-y-auto bg-gray-100 dark:bg-slate-900 transition-colors duration-300">

          {/* <Slider /> */}

          <div className="px-4 md:px-6 lg:px-8 py-6">
            <Outlet />
          </div>

          <Footer />

        </main>

      </div>

    </div>
  );
}

export default Layout;