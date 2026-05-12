import { useMemo } from "react";
import PageHeader from "../components/PageHeader";
import { useAppContext } from "../context/AppContext";

function Reports() {
  const { state } = useAppContext();

  const rows = useMemo(() => state.tasks.map((task, index) => ({ serial: index + 1, ...task })), [state.tasks]);

  return (
    <>
      <PageHeader title="Reports" subtitle="A clean front-end report table for task review and presentation." />

      <section className="panel table-panel">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Employee</th>
              <th>Task</th>
              <th>Department</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((task) => (
              <tr key={task.id}>
                <td>{task.serial}</td>
                <td>{task.employeeName}</td>
                <td>{task.taskName}</td>
                <td>{task.department}</td>
                <td>{task.priority}</td>
                <td>{task.status}</td>
                <td>{task.dueDate || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

export default Reports;
