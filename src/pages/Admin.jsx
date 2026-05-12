import {
  Activity,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { useAppContext } from "../context/AppContext";

const departments = [
  {
    name: "Development",
    manager: "Dhiliph Saravanan",
    members: 6,
    productivity: "92%",
    status: "Active",
  },
  {
    name: "Marketing",
    manager: "Naren Karthikeyan",
    members: 4,
    productivity: "81%",
    status: "Active",
  },
  {
    name: "Design",
    manager: "Saravanan",
    members: 3,
    productivity: "72%",
    status: "Review",
  },
  {
    name: "Operations",
    manager: "Hari",
    members: 5,
    productivity: "88%",
    status: "Active",
  },
];

const recentActivities = [
  "New employee added to Development department",
  "Attendance report generated successfully",
  "Manager role assigned to Hari",
  "Productivity analytics exported",
  "Task permissions updated by admin",
];

function Admin() {
  const { state } = useAppContext();
  const navigate = useNavigate();

  return (
    <>
      <PageHeader
        title="Admin Panel"
        subtitle="Manage employees, departments, access roles, productivity reports, and organizational operations."
      />

      {/* TOP STATS */}
      <section className="stats-grid">
        <StatCard
          title="Employees"
          value={state.employees?.length || 4}
          note="Total employee profiles"
          icon={Users}
          onClick={() => navigate("/employees")}
        />

        <StatCard
          title="Departments"
          value={departments.length}
          note="Active business units"
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Admins"
          value="2"
          note="Workspace administrators"
          icon={ShieldCheck}
        />

        <StatCard
          title="New Requests"
          value="5"
          note="Pending approval"
          icon={UserPlus}
          onClick={() => navigate("/notifications")}
        />
      </section>

      {/* MAIN GRID */}
      <section className="admin-dashboard-grid">
        {/* LEFT */}
        <div className="admin-left">
          {/* DEPARTMENT CONTROL */}
          <article className="panel">
            <div className="admin-panel-header">
              <div>
                <h2>Department Control</h2>
                <p>Monitor department structure and employee productivity.</p>
              </div>

              <button className="primary-btn">
                <UserPlus size={18} />
                Add Department
              </button>
            </div>

            <div className="admin-list">
              {departments.map((dept) => (
                <div className="admin-row enhanced-admin-row" key={dept.name}>
                  <div className="admin-main-info">
                    <strong>{dept.name}</strong>
                    <span>Manager: {dept.manager}</span>
                  </div>

                  <div className="admin-meta">
                    <strong>{dept.members}</strong>
                    <span>Members</span>
                  </div>

                  <div className="admin-meta">
                    <strong>{dept.productivity}</strong>
                    <span>Productivity</span>
                  </div>

                  <span
                    className={`attendance-badge ${
                      dept.status === "Active" ? "present" : "late"
                    }`}
                  >
                    {dept.status}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* ADMIN TABLE */}
          <article className="panel table-panel">
            <div className="admin-panel-header">
              <div>
                <h2>Employee Access Control</h2>
                <p>Manage employee roles and workspace permissions.</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Access</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Dhiliph Saravanan</td>
                  <td>Development</td>
                  <td>Admin</td>
                  <td>Active</td>
                  <td>
                    <button className="secondary-btn small-btn">
                      Manage
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>Naren Karthikeyan</td>
                  <td>Marketing</td>
                  <td>Manager</td>
                  <td>Active</td>
                  <td>
                    <button className="secondary-btn small-btn">
                      Manage
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>Hari</td>
                  <td>Operations</td>
                  <td>Employee</td>
                  <td>Review</td>
                  <td>
                    <button className="secondary-btn small-btn">
                      Manage
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </article>
        </div>

        {/* RIGHT */}
        <div className="admin-right">
          {/* QUICK ACTIONS */}
          <article className="panel">
            <h2>Quick Admin Actions</h2>

            <div className="admin-actions">
              <button
                className="primary-btn"
                onClick={() => navigate("/employees")}
              >
                Add Employee
              </button>

              <button className="secondary-btn">
                Create Department
              </button>

              <button className="secondary-btn">
                Assign Manager
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/reports")}
              >
                Generate Reports
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/attendance")}
              >
                Attendance Logs
              </button>

              <button className="danger-btn">
                Remove Access
              </button>
            </div>
          </article>

          {/* SYSTEM STATUS */}
          <article className="panel">
            <h2>System Status</h2>

            <div className="system-status-list">
              <div>
                <Activity size={18} />
                <span>Server Status</span>
                <strong className="success-text">Online</strong>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Task Sync</span>
                <strong className="success-text">Completed</strong>
              </div>

              <div>
                <CalendarClock size={18} />
                <span>Attendance Sync</span>
                <strong className="warning-text">Pending</strong>
              </div>
            </div>
          </article>

          {/* RECENT ADMIN ACTIVITY */}
          <article className="panel">
            <h2>Recent Activity</h2>

            <div className="mini-list">
              {recentActivities.map((activity, index) => (
                <div key={index}>
                  <strong>Admin Activity</strong>
                  <span>{activity}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default Admin;