import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./Component/Sidebar";
import Navbar from "./Component/Navbar";

import "./Styles/AdminLayout.css";

function AdminLayout() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (

    <div className="admin">

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="admin-main">

        <Navbar
          setSidebarOpen={setSidebarOpen}
        />

        <div className="admin-content">

          <Outlet />

        </div>

      </div>

    </div>

  );

}

export default AdminLayout;