import { CalendarCheck, Clock, Edit, UserCheck, UserX } from "lucide-react";
import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

const initialAttendanceData = [
  {
    id: 1,
    name: "Dhiliph Saravanan",
    department: "Development",
    date: "2026-05-11",
    checkIn: "09:15",
    checkOut: "18:10",
    status: "Present",
  },
  {
    id: 2,
    name: "Naren Karthikeyan",
    department: "Marketing",
    date: "2026-05-11",
    checkIn: "09:45",
    checkOut: "18:00",
    status: "Present",
  },
  {
    id: 3,
    name: "Hari",
    department: "Operations",
    date: "2026-05-11",
    checkIn: "",
    checkOut: "",
    status: "Absent",
  },
  {
    id: 4,
    name: "Saravanan",
    department: "Design",
    date: "2026-05-11",
    checkIn: "10:05",
    checkOut: "17:45",
    status: "Late",
  },
];

function Attendance() {
  const [attendanceData, setAttendanceData] = useState(initialAttendanceData);
  const [editingPerson, setEditingPerson] = useState(null);

  const stats = useMemo(() => {
    const present = attendanceData.filter((item) => item.status === "Present").length;
    const absent = attendanceData.filter((item) => item.status === "Absent").length;
    const late = attendanceData.filter((item) => item.status === "Late").length;

    return { present, absent, late };
  }, [attendanceData]);

  function handleEditClick(person) {
    setEditingPerson(person);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setEditingPerson({
      ...editingPerson,
      [name]: value,
    });
  }

  function handleUpdateAttendance(e) {
    e.preventDefault();

    setAttendanceData((prevData) =>
      prevData.map((person) =>
        person.id === editingPerson.id ? editingPerson : person
      )
    );

    setEditingPerson(null);
  }

  function formatTime(time) {
    if (!time) return "-";

    const [hour, minute] = time.split(":");
    const date = new Date();
    date.setHours(hour);
    date.setMinutes(minute);

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <>
      <PageHeader
        title="Attendance Management"
        subtitle="Track, review, and edit employee attendance records from one professional workspace."
      />

      <section className="stats-grid">
        <StatCard
          title="Present"
          value={stats.present}
          note="Employees available today"
          icon={UserCheck}
        />

        <StatCard
          title="Absent"
          value={stats.absent}
          note="Employees not available"
          icon={UserX}
        />

        <StatCard
          title="Late Entry"
          value={stats.late}
          note="Reported after office time"
          icon={Clock}
        />

        <StatCard
          title="Today"
          value="11"
          note="May 2026 attendance"
          icon={CalendarCheck}
        />
      </section>

      <section className="panel table-panel">
        <div className="section-row">
          <div>
            <h2>Daily Attendance Sheet</h2>
            <p>Edit employee attendance status, check-in time, and check-out time.</p>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {attendanceData.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.department}</td>
                <td>{item.date}</td>
                <td>{formatTime(item.checkIn)}</td>
                <td>{formatTime(item.checkOut)}</td>
                <td>
                  <span className={`attendance-badge ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button
                    className="secondary-btn small-btn"
                    onClick={() => handleEditClick(item)}
                  >
                    <Edit size={15} />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {editingPerson && (
        <div className="modal-backdrop" onClick={() => setEditingPerson(null)}>
          <form
            className="modal-card attendance-edit-modal slide-up"
            onSubmit={handleUpdateAttendance}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-btn"
              onClick={() => setEditingPerson(null)}
            >
              ×
            </button>

            <h2>Edit Attendance</h2>
            <p>Update attendance details for {editingPerson.name}.</p>

            <div className="form-grid">
              <label>
                Employee Name
                <input
                  name="name"
                  value={editingPerson.name}
                  onChange={handleChange}
                />
              </label>

              <label>
                Department
                <select
                  name="department"
                  value={editingPerson.department}
                  onChange={handleChange}
                >
                  <option>Development</option>
                  <option>Marketing</option>
                  <option>Operations</option>
                  <option>Design</option>
                  <option>HR</option>
                </select>
              </label>

              <label>
                Date
                <input
                  type="date"
                  name="date"
                  value={editingPerson.date}
                  onChange={handleChange}
                />
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={editingPerson.status}
                  onChange={handleChange}
                >
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                </select>
              </label>

              <label>
                Check In
                <input
                  type="time"
                  name="checkIn"
                  value={editingPerson.checkIn}
                  onChange={handleChange}
                  disabled={editingPerson.status === "Absent"}
                />
              </label>

              <label>
                Check Out
                <input
                  type="time"
                  name="checkOut"
                  value={editingPerson.checkOut}
                  onChange={handleChange}
                  disabled={editingPerson.status === "Absent"}
                />
              </label>
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                Update Attendance
              </button>

              <button
                className="secondary-btn"
                type="button"
                onClick={() => setEditingPerson(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default Attendance;