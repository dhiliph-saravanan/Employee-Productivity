import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PageHeader from "../components/PageHeader";
import { useAppContext } from "../context/AppContext";

function Analytics() {
  const { state } = useAppContext();

  const chartData = useMemo(() => {
    const departments = state.tasks.reduce((acc, task) => {
      acc[task.department] = (acc[task.department] || 0) + 1;
      return acc;
    }, {});

    const status = state.tasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1;
      return acc;
    }, {});

    const departmentData = Object.entries(departments).map(([name, value]) => ({
      name,
      tasks: value,
    }));

    const statusData = Object.entries(status).map(([name, value]) => ({
      name,
      value,
    }));

    const weeklyData = [
      { day: "Mon", completed: 2 },
      { day: "Tue", completed: 4 },
      { day: "Wed", completed: 3 },
      { day: "Thu", completed: 5 },
      { day: "Fri", completed: 6 },
      { day: "Sat", completed: 4 },
    ];

    return { departmentData, statusData, weeklyData };
  }, [state.tasks]);

  const colors = ["#4f46e5", "#7c3aed", "#06b6d4", "#10b981", "#f59e0b"];

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Real visual charts for task performance, department workload, and weekly productivity."
      />

      <section className="analytics-grid">
        <article className="panel chart-panel">
          <h2>Department Workload</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData.departmentData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" radius={[12, 12, 0, 0]} fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </article>

        <article className="panel chart-panel">
          <h2>Status Distribution</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData.statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={105}
                label
              >
                {chartData.statusData.map((_, index) => (
                  <Cell key={index} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </article>

        <article className="panel chart-panel wide-chart">
          <h2>Weekly Productivity</h2>

          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={chartData.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="completed"
                stroke="#7c3aed"
                strokeWidth={4}
                dot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </article>
      </section>
    </>
  );
}

export default Analytics;