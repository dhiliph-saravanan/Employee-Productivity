import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { useAppContext } from "../context/AppContext";

const emptyEmployee = {
  name: "",
  role: "",
  department: "",
  email: "",
  phone: "",
  location: "",
  joinDate: "",
  experience: "",
  employeeId: "",
  workMode: "",
  shift: "",
  skills: "",
  address: "",
  bio: "",
};

function Employees() {
  const { state, dispatch } = useAppContext();
  const [activeEmployee, setActiveEmployee] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState(emptyEmployee);

  const employees = useMemo(() => {
    return state.employees.map((employee) => {
      const employeeTasks = state.tasks.filter(
        (task) => task.employeeName === employee.name
      );

      const completed = employeeTasks.filter(
        (task) => task.status === "Completed"
      ).length;

      const progress = employeeTasks.length
        ? Math.round((completed / employeeTasks.length) * 100)
        : 0;

      return {
        ...employee,
        tasks: employeeTasks,
        completed,
        progress,
      };
    });
  }, [state.employees, state.tasks]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const employeePayload = {
      ...formData,
      id: editingEmployee ? editingEmployee.id : Date.now(),
      oldName: editingEmployee?.name,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    dispatch({
      type: editingEmployee ? "UPDATE_EMPLOYEE" : "ADD_EMPLOYEE",
      payload: employeePayload,
    });

    setFormData(emptyEmployee);
    setEditingEmployee(null);
  }

  function handleEdit(employee) {
    setEditingEmployee(employee);
    setFormData({
      ...employee,
      skills: employee.skills.join(", "),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    dispatch({ type: "DELETE_EMPLOYEE", payload: id });
  }

  function handleClear() {
    setFormData(emptyEmployee);
    setEditingEmployee(null);
  }

  return (
    <>
      <PageHeader
        title="Employee Profiles"
        subtitle="Add, edit, delete and view complete employee profile details."
      />

      <section className="employee-grid">
        {employees.map((employee) => (
          <article className="employee-card float-in" key={employee.id}>
            <div className="avatar">{employee.name.charAt(0)}</div>

            <h3>{employee.name}</h3>
            <p>{employee.role}</p>

            <div className="employee-short-info">
              <span>{employee.department}</span>
              <span>{employee.workMode}</span>
            </div>

            <div className="employee-progress">
              <div>
                <b style={{ width: `${employee.progress}%` }}></b>
              </div>
              <small>{employee.progress}% productivity</small>
            </div>

            <span>{employee.tasks.length} assigned tasks</span>

            <div className="employee-card-actions">
              <button
                className="secondary-btn"
                onClick={() => setActiveEmployee(employee)}
              >
                View Profile
              </button>

              <button className="secondary-btn" onClick={() => handleEdit(employee)}>
                Edit
              </button>

              <button className="danger-btn" onClick={() => handleDelete(employee.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="panel employee-form-panel">
        <h1>{editingEmployee ? "Edit Employee" : "Add New Employee"}</h1>

        <form className="pro-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Employee Name *
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
              />
            </label>

            <label>
              Role *
              <input
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Enter role"
                required
              />
            </label>

            <label>
              Department *
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select department</option>
                <option>Development</option>
                <option>HR</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Finance</option>
              </select>
            </label>

            <label>
              Work Mode *
              <select
                name="workMode"
                value={formData.workMode}
                onChange={handleChange}
                required
              >
                <option value="">Select work mode</option>
                <option>Office</option>
                <option>Remote</option>
                <option>Hybrid</option>
              </select>
            </label>

            <label>
              Email
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </label>

            <label>
              Phone
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </label>

            <label>
              Location
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
              />
            </label>

            <label>
              Joining Date
              <input
                type="date"
                name="joinDate"
                value={formData.joinDate}
                onChange={handleChange}
              />
            </label>

            <label>
              Experience
              <input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Example: 2 Years"
              />
            </label>

            <label>
              Employee ID
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="Example: EMP-004"
              />
            </label>

            <label>
              Shift
              <select name="shift" value={formData.shift} onChange={handleChange}>
                <option value="">Select shift</option>
                <option>Morning Shift</option>
                <option>General Shift</option>
                <option>Night Shift</option>
                <option>Flexible Shift</option>
              </select>
            </label>

            <label>
              Skills
              <input
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, UI Design, Reporting"
              />
            </label>
          </div>

          <label>
            Address
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter employee address"
            />
          </label>

          <label>
            Bio
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write short employee bio..."
            />
          </label>

          <div className="draft-box">
            <strong>Employee Preview:</strong>{" "}
            {formData.name || "Employee"} - {formData.role || "Role"}
          </div>

          <div className="form-actions">
            <button className="primary-btn" type="submit">
              {editingEmployee ? "Update Employee" : "Add Employee"}
            </button>

            <button className="secondary-btn" type="button" onClick={handleClear}>
              Clear
            </button>
          </div>
        </form>
      </section>

      {activeEmployee && (
        <div className="modal-backdrop" onClick={() => setActiveEmployee(null)}>
          <article
            className="modal-card employee-profile-modal slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={() => setActiveEmployee(null)}>
              ×
            </button>

            <div className="profile-hero">
              <div className="avatar large-avatar">
                {activeEmployee.name.charAt(0)}
              </div>
              <div>
                <h2>{activeEmployee.name}</h2>
                <p>{activeEmployee.role}</p>
                <span className="badge completed">{activeEmployee.employeeId}</span>
              </div>
            </div>

            <p className="profile-bio">{activeEmployee.bio}</p>
          </article>
        </div>
      )}
    </>
  );
}

export default Employees;