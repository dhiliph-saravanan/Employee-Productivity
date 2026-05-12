import { LogOut, Moon, Search, Sun } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function Topbar() {
  const { state, dispatch } = useAppContext();

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Welcome back</p>
        <h1>{state.employeeName || "Employee"}</h1>
      </div>

      <div className="top-actions">
        <div className="global-search">
          <Search size={18} />
          <input type="text" placeholder="Search workspace..." />
        </div>

        <button className="icon-btn" onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
          {state.theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button className="logout-btn" onClick={() => dispatch({ type: "LOGOUT" })}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;
