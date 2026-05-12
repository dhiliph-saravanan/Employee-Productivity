import {
  CheckCircle2,
  Clock3,
  Flame,
  ListTodo,
  ShieldCheck,
} from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { useAppContext } from "../context/AppContext";

function Dashboard() {
  const { state } = useAppContext();
  const navigate = useNavigate();

  const analytics = useMemo(() => {
    const total = state.tasks.length;
    const completed = state.tasks.filter(
      (task) => task.status === "Completed"
    ).length;
    const pending = state.tasks.filter(
      (task) => task.status === "Pending"
    ).length;
    const highPriority = state.tasks.filter(
      (task) => task.priority === "High"
    ).length;
    const employees = new Set(state.tasks.map((task) => task.employeeName)).size;
    const completion = total ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, highPriority, employees, completion };
  }, [state.tasks]);

  const recentTasks = useMemo(() => state.tasks.slice(0, 4), [state.tasks]);

  function goToTasks(filterType) {
    navigate(`/tasks?filter=${filterType}&scroll=cards`);
  }

  return (
    <>
      <PageHeader
        title="Executive Dashboard"
        subtitle="A professional overview of team tasks, progress, and productivity insights."
      />

      <div className="dashboard-admin-row">
        <button
          className="primary-btn admin-corner-btn"
          onClick={() => navigate("/admin")}
        >
          <ShieldCheck size={18} />
          Admin Panel
        </button>
      </div>

      <section className="stats-grid">
        <StatCard
          title="Total Tasks"
          value={analytics.total}
          note="Click to view all tasks"
          icon={ListTodo}
          onClick={() => goToTasks("all")}
        />

        <StatCard
          title="Completed"
          value={analytics.completed}
          note={`${analytics.completion}% completion rate`}
          icon={CheckCircle2}
          onClick={() => goToTasks("completed")}
        />

        <StatCard
          title="Pending"
          value={analytics.pending}
          note="Click to view pending tasks"
          icon={Clock3}
          onClick={() => goToTasks("pending")}
        />

        <StatCard
          title="High Priority"
          value={analytics.highPriority}
          note="Click to view urgent tasks"
          icon={Flame}
          onClick={() => goToTasks("high")}
        />
      </section>

      <section className="dashboard-grid">
        <article className="panel wide-panel slide-up">
          <h2>Productivity Progress</h2>
          <p>Completed work compared with total assigned tasks.</p>

          <div className="progress-ring">
            <div style={{ "--progress": `${analytics.completion}%` }}>
              <strong>{analytics.completion}%</strong>
            </div>
          </div>
        </article>

        <article className="panel slide-up">
          <h2>Recent Tasks</h2>

          <div className="mini-list">
            {recentTasks.map((task) => (
              <div key={task.id}>
                <strong>{task.taskName}</strong>
                <span>
                  {task.employeeName} • {task.status}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </>
  );
}

export default Dashboard;