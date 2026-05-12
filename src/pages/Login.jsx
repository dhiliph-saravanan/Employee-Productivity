import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function Login() {
  const [name, setName] = useState("");
  const inputRef = useRef(null);
  const { dispatch } = useAppContext();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter employee name");
      return;
    }
    dispatch({ type: "LOGIN", payload: name.trim() });
  }

  return (
    <main className="login-screen">
      <section className="login-hero fade-in">
        <div className="login-badge"><Sparkles size={18} /> Professional Front-end App</div>
        <h1>Manage employee productivity with a modern HR dashboard.</h1>
        <p>Track tasks, analyze progress, manage employees, and generate front-end reports without using any backend server.</p>
      </section>

      <form className="login-panel slide-up" onSubmit={handleLogin}>
        <h2>Sign in</h2>
        <p>Enter your name to continue to the workspace.</p>
        <input ref={inputRef} value={name} onChange={(e) => setName(e.target.value)} placeholder="Employee name" />
        <br></br><br></br>
        <button className="primary-btn">Continue <ArrowRight size={18} /></button>
      </form>
    </main>
  );
}

export default Login;
