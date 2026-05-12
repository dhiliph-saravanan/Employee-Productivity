import { Bell, Lock, Palette, Save, Settings2, User } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { useAppContext } from "../context/AppContext";

function Settings() {
  const { state, dispatch } = useAppContext();

  const [settings, setSettings] = useState({
    fullName: state.employeeName || "",
    email: "employee@kanavu.com",
    role: "Front-end Developer",
    notifications: true,
    taskAlerts: true,
    weeklyReports: false,
    compactMode: false,
    autoSave: true,
    language: "English",
    timezone: "India Standard Time",
    privacy: "Team Only",
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  }
 
function handleSave(e) {
  e.preventDefault();

  const updatedName = settings.fullName.trim();

  if (!updatedName) {
    alert("Name cannot be empty");
    return;
  }

  dispatch({
    type: "UPDATE_PROFILE",
    payload: updatedName,
  });

  alert("Settings saved successfully!");
}

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Customize your profile, appearance, notifications, productivity preferences, and privacy options."
      />

      <form className="settings-layout" onSubmit={handleSave}>
        <section className="panel settings-section">
          <div className="settings-title">
            <User size={22} />
            <div>
              <h2>Profile Settings</h2>
              <p>Manage basic employee profile information.</p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Full Name
              <input
                name="fullName"
                value={settings.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
              />
            </label>

            <label>
              Email
              <input
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </label>

            <label>
              Role
              <input
                name="role"
                value={settings.role}
                onChange={handleChange}
                placeholder="Enter role"
              />
            </label>

            <label>
              Language
              <select name="language" value={settings.language} onChange={handleChange}>
                <option>English</option>
                <option>Tamil</option>
                <option>Hindi</option>
              </select>
            </label>
          </div>
        </section>

        <section className="panel settings-section">
          <div className="settings-title">
            <Palette size={22} />
            <div>
              <h2>Appearance</h2>
              <p>Change the visual theme of your dashboard.</p>
            </div>
          </div>

          <div className="settings-option-card">
            <div>
              <strong>Current Theme</strong>
              <span>{state.theme === "light" ? "Light Mode" : "Dark Mode"}</span>
            </div>

            <button
              type="button"
              className="primary-btn"
              onClick={() => dispatch({ type: "TOGGLE_THEME" })}
            >
              Switch to {state.theme === "light" ? "Dark" : "Light"} Mode
            </button>
          </div>

          <label className="toggle-row">
            <div>
              <strong>Compact Dashboard</strong>
              <span>Reduce spacing and make cards smaller.</span>
            </div>
            <input
              type="checkbox"
              name="compactMode"
              checked={settings.compactMode}
              onChange={handleChange}
            />
          </label>
        </section>

        <section className="panel settings-section">
          <div className="settings-title">
            <Bell size={22} />
            <div>
              <h2>Notifications</h2>
              <p>Control task and productivity alerts.</p>
            </div>
          </div>

          <label className="toggle-row">
            <div>
              <strong>Enable Notifications</strong>
              <span>Receive general workspace notifications.</span>
            </div>
            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
            />
          </label>

          <label className="toggle-row">
            <div>
              <strong>Task Deadline Alerts</strong>
              <span>Get alerts for pending and high priority tasks.</span>
            </div>
            <input
              type="checkbox"
              name="taskAlerts"
              checked={settings.taskAlerts}
              onChange={handleChange}
            />
          </label>

          <label className="toggle-row">
            <div>
              <strong>Weekly Reports</strong>
              <span>Receive weekly productivity summaries.</span>
            </div>
            <input
              type="checkbox"
              name="weeklyReports"
              checked={settings.weeklyReports}
              onChange={handleChange}
            />
          </label>
        </section>

        <section className="panel settings-section">
          <div className="settings-title">
            <Settings2 size={22} />
            <div>
              <h2>Productivity Preferences</h2>
              <p>Manage work settings and auto-save behaviour.</p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Timezone
              <select name="timezone" value={settings.timezone} onChange={handleChange}>
                <option>India Standard Time</option>
                <option>Greenwich Mean Time</option>
                <option>Pacific Standard Time</option>
              </select>
            </label>

            <label>
              Privacy
              <select name="privacy" value={settings.privacy} onChange={handleChange}>
                <option>Only Me</option>
                <option>Team Only</option>
                <option>Public Workspace</option>
              </select>
            </label>
          </div>

          <label className="toggle-row">
            <div>
              <strong>Auto Save Drafts</strong>
              <span>Automatically save task form data while typing.</span>
            </div>
            <input
              type="checkbox"
              name="autoSave"
              checked={settings.autoSave}
              onChange={handleChange}
            />
          </label>
        </section>

        <section className="panel settings-section">
          <div className="settings-title">
            <Lock size={22} />
            <div>
              <h2>Security</h2>
              <p>Front-end demo security options.</p>
            </div>
          </div>

          <div className="settings-option-card">
            <div>
              <strong>Login Status</strong>
              <span>{state.isLoggedIn ? "Currently signed in" : "Not signed in"}</span>
            </div>

            <button
              type="button"
              className="danger-btn"
              onClick={() => dispatch({ type: "LOGOUT" })}
            >
              Logout
            </button>
          </div>
        </section>

        <section className="settings-save-bar">
          <div>
            <strong>Ready to save changes?</strong>
            <span>These settings are front-end demo preferences.</span>
          </div>

          <button className="primary-btn">
            <Save size={18} />
            Save Settings
          </button>
        </section>
      </form>
    </>
  );
}

export default Settings;