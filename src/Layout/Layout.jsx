
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./SideBar";
import Footer from "./Footer";

function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app-layout">

      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <div className="app-layout-content">

        <Navbar setIsOpen={setIsOpen} />

        <main className="app-main-content">
          <div className="app-page-content">
            <Outlet />
          </div>

          <Footer />
        </main>

      </div>

    </div>
  );
}

export default Layout;
