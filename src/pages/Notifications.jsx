import { AlertTriangle, Bell, CheckCircle2, Clock3 } from "lucide-react";
import PageHeader from "../components/PageHeader";

const notifications = [
  {
    id: 1,
    title: "High priority task pending",
    message: "The webpage task assigned to Dhiliph needs attention today.",
    time: "10 minutes ago",
    type: "warning",
    icon: AlertTriangle,
  },
  {
    id: 2,
    title: "Task completed",
    message: "Voice task was successfully marked as completed.",
    time: "1 hour ago",
    type: "success",
    icon: CheckCircle2,
  },
  {
    id: 3,
    title: "Attendance reminder",
    message: "Hari has not checked in today.",
    time: "2 hours ago",
    type: "danger",
    icon: Clock3,
  },
  {
    id: 4,
    title: "Weekly report ready",
    message: "Your weekly productivity summary is ready to review.",
    time: "Yesterday",
    type: "info",
    icon: Bell,
  },
];

function Notifications() {
  return (
    <>
      <PageHeader
        title="Notifications Center"
        subtitle="View task alerts, attendance reminders, productivity updates, and system notifications."
      />

      <section className="notification-layout">
        {notifications.map(({ id, title, message, time, type, icon: Icon }) => (
          <article className={`notification-card ${type}`} key={id}>
            <div className="notification-icon">
              <Icon size={22} />
            </div>

            <div>
              <h3>{title}</h3>
              <p>{message}</p>
              <span>{time}</span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default Notifications;