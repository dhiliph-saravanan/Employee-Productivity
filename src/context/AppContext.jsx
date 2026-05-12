import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const AppContext = createContext(null);

const sampleEmployees = [
  {
    id: 1,
    name: "Dhiliph Saravanan",
    role: "Full Stack Developer",
    department: "Development",
    email: "dhilphsaravanan@kanavu.com",
    phone: "+91 98765 43210",
    location: "Erode",
    joinDate: "2026-05-06",
    experience: "Freser",
    employeeId: "EMP-001",
    workMode: "Hybrid",
    shift: "Morning Shift",
    skills: ["Team Coordination", "Reporting", "Process Planning"],
    address: "Chennimalai, Erode, Tamil Nadu",
    bio: "Dhiliph manages daily Development, Deployment tracking, and team coordination.",
  },
  {
    id: 2,
    name: "Naren Karthikeyan",
    role: "HR Associate",
    department: "HR",
    email: "naren.karthikeyan@kanavu.com",
    phone: "+91 91234 56780",
    location: "Coimbatore",
    joinDate: "2023-11-20",
    experience: "4 Years",
    employeeId: "EMP-002",
    workMode: "Office",
    shift: "General Shift",
    skills: ["Recruitment", "Onboarding", "Employee Relations"],
    address: "RS Puram, Coimbatore, Tamil Nadu",
    bio: "Naren handles employee onboarding, HR documentation, and engagement activities.",
  },
  {
    id: 3,
    name: "Hari",
    role: "UI Designer",
    department: "Design",
    email: "hari@kanavu.com",
    phone: "+91 99887 76655",
    location: "Bengaluru",
    joinDate: "2025-01-08",
    experience: "2 Years",
    employeeId: "EMP-003",
    workMode: "Remote",
    shift: "Flexible Shift",
    skills: ["UI Design", "Figma", "Design Systems"],
    address: "Indiranagar, Bengaluru, Karnataka",
    bio: "Hari designs modern dashboard interfaces, UI cards, and product screens.",
  },
];

const sampleTasks = [
  {
    id: 101,
    employeeName: "Dhiliph Saravanan",
    taskName: "Prepare weekly productivity report",
    department: "Development",
    priority: "High",
    status: "Pending",
    dueDate: "2026-05-14",
    description: "Collect team-wise completed tasks and prepare a summary report.",
  },
  {
    id: 102,
    employeeName: "Naren Karthikeyan",
    taskName: "Update employee onboarding checklist",
    department: "HR",
    priority: "Medium",
    status: "Completed",
    dueDate: "2026-05-10",
    description: "Improve the onboarding checklist with latest company process steps.",
  },
  {
    id: 103,
    employeeName: "Hari",
    taskName: "Design dashboard UI cards",
    department: "Design",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-05-16",
    description: "Create modern cards, badges, and page layouts for productivity dashboard.",
  },
];

const initialState = {
  isLoggedIn: false,
  employeeName: "",
  theme: "light",
  employees: sampleEmployees,
  tasks: sampleTasks,
  draft: {
    employeeName: "",
    taskName: "",
    department: "",
    priority: "",
    status: "",
    dueDate: "",
    description: "",
  },
};

function loadInitialState() {
  try {
    const savedState = localStorage.getItem("protask-state");
    const parsed = savedState ? JSON.parse(savedState) : initialState;

    return {
      ...initialState,
      ...parsed,
      employees: parsed.employees || sampleEmployees, 
    };
  } catch {
    return initialState;
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, isLoggedIn: true, employeeName: action.payload };

    case "LOGOUT":
      return { ...state, isLoggedIn: false, employeeName: "" };

    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };

    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };
    case "UPDATE_PROFILE":
      return {
        ...state,
        employeeName: action.payload,
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case "SAVE_DRAFT":
      return { ...state, draft: action.payload };

    case "CLEAR_DRAFT":
      return { ...state, draft: initialState.draft };

    default:
      return state;

      case "ADD_EMPLOYEE":
  return {
    ...state,
    employees: [action.payload, ...state.employees],
  };

case "UPDATE_EMPLOYEE":
  return {
    ...state,
    employees: state.employees.map((employee) =>
      employee.id === action.payload.id ? action.payload : employee
    ),
    tasks: state.tasks.map((task) =>
      task.employeeName === action.payload.oldName
        ? { ...task, employeeName: action.payload.name }
        : task
    ),
  };

case "DELETE_EMPLOYEE":
  return {
    ...state,
    employees: state.employees.filter((employee) => employee.id !== action.payload),
  };
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem("protask-state", JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
}