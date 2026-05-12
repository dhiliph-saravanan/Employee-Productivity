import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";

const emptyForm = {
  employeeName: "",
  taskName: "",
  department: "",
  priority: "",
  status: "",
  dueDate: "",
  description: "",
};

function TaskForm({ editingTask, onFinishEdit }) {
  const { state, dispatch } = useAppContext();
  const [formData, setFormData] = useState(editingTask || state.draft || emptyForm);
  const employeeInputRef = useRef(null);

  useEffect(() => {
    employeeInputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (editingTask) {
      setFormData(editingTask);
    }
  }, [editingTask]);

  useEffect(() => {
    if (!editingTask) {
      dispatch({ type: "SAVE_DRAFT", payload: formData });
    }
  }, [formData, dispatch, editingTask]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const requiredFields = ["employeeName", "taskName", "department", "priority", "status"];
    const isInvalid = requiredFields.some((field) => formData[field].trim() === "");

    if (isInvalid) {
      alert("Please fill all required fields");
      return;
    }

    if (editingTask) {
      dispatch({ type: "UPDATE_TASK", payload: formData });
      onFinishEdit?.();
      return;
    }

    dispatch({ type: "ADD_TASK", payload: { id: Date.now(), ...formData } });
    setFormData(emptyForm);
    dispatch({ type: "CLEAR_DRAFT" });
    employeeInputRef.current?.focus();
  }

  function handleClear() {
    if (window.confirm("Are you sure you want to clear all the data?")) {
      setFormData(emptyForm);
      dispatch({ type: "CLEAR_DRAFT" });
    }
  }

  return (
    <form className="pro-form slide-up" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Employee Name *
          <input ref={employeeInputRef} name="employeeName" value={formData.employeeName} onChange={handleChange} placeholder="Enter employee name" />
        </label>

        <label>
          Task Name *
          <input name="taskName" value={formData.taskName} onChange={handleChange} placeholder="Enter task title" />
        </label>

        <label>
          Department *
          <select name="department" value={formData.department} onChange={handleChange}>
            <option value="">Select department</option>
            <option>HR</option>
            <option>Design</option>
            <option>Development</option>
            <option>Marketing</option>
            <option>Operations</option>
            <option>Hosipitality</option>
            <option>Sales</option>
          </select>
        </label>

        <label>
          Priority *
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="">Select priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>

        <label>
          Status *
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="">Select status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>

        <label>
          Due Date
          <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
        </label>
      </div>

      <label>
        Description
        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Write task details..." />
      </label>

      {!editingTask && (
        <div className="draft-box">
          <strong>Auto Save Preview:</strong> {formData.employeeName || "Employee"} - {formData.taskName || "Task draft"}
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="primary-btn">{editingTask ? "Update Task" : "Create Task"}</button>
        {editingTask && <button type="button" className="secondary-btn" onClick={onFinishEdit}>Cancel</button>}
        <button type="button" className="primary-btn" onClick={handleClear}>Clear</button>
      </div>
    </form>
  );
}

export default TaskForm;
