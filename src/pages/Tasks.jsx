import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { useAppContext } from "../context/AppContext";

function Tasks() {
  const { state, dispatch } = useAppContext();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [editingTask, setEditingTask] = useState(null);

  const taskBoardRef = useRef(null);

  useEffect(() => {
    const filter = searchParams.get("filter");
    const scroll = searchParams.get("scroll");

    setSearch("");

    if (filter === "completed") {
      setStatus("Completed");
      setPriority("All");
    } else if (filter === "pending") {
      setStatus("Pending");
      setPriority("All");
    } else if (filter === "high") {
      setStatus("All");
      setPriority("High");
    } else {
      setStatus("All");
      setPriority("All");
    }

    if (scroll === "cards") {
      setTimeout(() => {
        taskBoardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);
    }
  }, [searchParams]);

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      const matchesSearch = `${task.employeeName} ${task.taskName} ${task.department} ${task.priority} ${task.status}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus = status === "All" || task.status === status;
      const matchesPriority = priority === "All" || task.priority === priority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [state.tasks, search, status, priority]);

  return (
    <>
      <PageHeader
        title="Task Management"
        subtitle="Create, search, edit, delete, and filter employee tasks from one professional workspace."
      />

      <section className="panel">
        <h1>{editingTask ? "Edit Task" : "Create New Task"}</h1>
        <TaskForm editingTask={editingTask} onFinishEdit={() => setEditingTask(null)} />
      </section>

      <section className="panel" ref={taskBoardRef}>
        <div className="section-row">
          <div>
            <h1>Task Board</h1>
            <p>Search is optimized using memoization.</p>
          </div>

          <div className="filters">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
            />

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <div className="task-grid">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={(id) => dispatch({ type: "DELETE_TASK", payload: id })}
            />
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <p className="empty-state">No matching tasks found.</p>
        )}
      </section>
    </>
  );
}

export default Tasks;