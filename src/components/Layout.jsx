import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function Layout() {
  return (
    <div className="shell">
      <Sidebar />
      <div className="workspace">
        <Topbar />
        <main className="page-wrap">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
