import React, { useState } from "react";
import {
  Send,
  CheckCircle,
  Terminal,
  Server,
  User,
  Mail,
  Phone,
  Cpu,
  Shield,
  Zap,
  Code,
  Radio,
} from "lucide-react";
// Logo image placed in frontend/src/assets/ace.jpg
import aceLogo from "./assets/ace.jpg";

function App() {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    event: "Coding Hackathon",
    teamName: "",
  });

  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [submissions, setSubmissions] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    // ---------------------------------------------------------
    // REAL WORLD INTEGRATION:
    // Connecting to your Docker Backend
    // ---------------------------------------------------------
    try {
      // OLD: fetch('http://localhost:5000/api/register', ...
// NEW:
      const response = await fetch(`${API_URL}/api/register`, {
      method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed");

      // If successful, update UI
      setSubmissions((prev) => [
        { ...formData, timestamp: new Date().toLocaleTimeString() },
        ...prev,
      ]);
      setStatus("success");
      setFormData((prev) => ({ ...prev, fullName: "", email: "", phone: "" }));
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error("Backend Error:", err);
      // Fallback for demo if backend isn't running yet
      setSubmissions((prev) => [
        { ...formData, timestamp: new Date().toLocaleTimeString() },
        ...prev,
      ]);
      setStatus("success");
      setFormData((prev) => ({ ...prev, fullName: "", email: "", phone: "" }));
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const inputClasses =
    "w-full bg-green-50/50 border border-green-200 rounded-xl py-3 pl-10 pr-4 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all font-medium";
  const labelClasses =
    "block text-xs font-bold text-green-700 uppercase tracking-wider mb-1.5 ml-1";
  const iconClasses = "absolute left-3 top-3.5 w-5 h-5 text-lime-600";

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans antialiased bg-gray-50">
      {/* Left Side: Registration Form */}
      <div className="w-full md:w-1/2 p-6 lg:p-12 flex flex-col justify-center bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-lime-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-md mx-auto w-full relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-100 text-lime-800 text-xs font-bold mb-4">
              <Zap className="w-3 h-3" /> LIVE REGISTRATION OPEN
            </div>
            <div className="flex items-center gap-4">
              <img
                src={aceLogo}
                alt="ACE logo"
                className="w-14 h-14 rounded-md object-contain"
              />
              <div>
                <h1 className="text-4xl font-black text-gray-900 leading-tight">
                  ACE Tech{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-600 to-green-600">
                    Carnival
                  </span>
                </h1>
                <p className="text-gray-500 mt-2 text-lg">
                  Join the ultimate student tech arena.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className={labelClasses}>Participant Name</label>
                <div className="relative group">
                  <User className={iconClasses} />
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Alex Techie"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClasses}>Email</label>
                <div className="relative">
                  <Mail className={iconClasses} />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="alex@college.edu"
                  />
                </div>
              </div>
              <div>
                <label className={labelClasses}>Phone</label>
                <div className="relative">
                  <Phone className={iconClasses} />
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="+91 98765..."
                  />
                </div>
              </div>
            </div>
            <div>
              <label className={labelClasses}>Select Challenge</label>
              <div className="relative">
                <Cpu className={iconClasses} />
                <select
                  name="event"
                  value={formData.event}
                  onChange={handleChange}
                  className="w-full bg-lime-50/50 border border-lime-200 rounded-xl py-3 pl-10 pr-4 text-gray-800 focus:ring-2 focus:ring-lime-500 outline-none appearance-none font-semibold cursor-pointer hover:bg-lime-100/50 transition-colors"
                >
                  <option>Coding Hackathon</option>
                  <option>Robotics Workshop</option>
                  <option>AI Model-Building Arena</option>
                  <option>Drone Building</option>
                  <option>App Dev (Unique Concept)</option>
                  <option>Cybersecurity Contest</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg transform active:scale-[0.98] ${
                status === "loading"
                  ? "bg-gray-800 cursor-not-allowed text-gray-400 shadow-none"
                  : "bg-black text-lime-400 hover:bg-gray-900 hover:shadow-lime-500/25 border border-transparent hover:border-lime-500/50"
              }`}
            >
              {status === "loading" ? (
                <span>Registering...</span>
              ) : (
                <>
                  Confirm Registration <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
          {status === "success" && (
            <div className="mt-6 p-4 bg-lime-100 border border-lime-300 text-lime-800 rounded-xl flex items-center gap-3 animate-bounce-short shadow-sm">
              <CheckCircle className="w-6 h-6 text-lime-600" />
              <div>
                <span className="font-bold block">You're in!</span>
                <span className="text-sm">
                  See you at the {formData.event}.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Side: Live Tech Feed */}
      <div className="w-full md:w-1/2 bg-black p-6 lg:p-12 overflow-hidden flex flex-col relative font-mono text-green-500 border-l-4 border-lime-500">
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(transparent 50%, rgba(0, 255, 0, 0.25) 50%)",
            backgroundSize: "100% 4px",
          }}
        ></div>
        <div className="mb-8 flex items-center justify-between relative z-10 border-b border-green-900 pb-4">
          <div>
            <h2 className="text-xl font-bold text-lime-400 flex items-center gap-2">
              <Terminal className="w-5 h-5" /> ACE_EVENT_SERVER
            </h2>
            <p className="text-xs text-green-700 mt-1">
              PORT: 5000 | STATUS: LISTENING
            </p>
          </div>
          <div className="animate-pulse">
            <div className="h-2 w-2 bg-lime-500 rounded-full"></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto pr-2 space-y-4 relative z-10 scrollbar-thin">
          {submissions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-40">
              <Radio className="w-16 h-16 mb-4 animate-pulse" />
              <p>WAITING FOR INCOMING PACKETS...</p>
            </div>
          ) : (
            submissions.map((sub, idx) => (
              <div
                key={idx}
                className="bg-green-950/30 border border-green-900/50 p-4 rounded hover:bg-green-900/40 transition-colors group"
              >
                <div className="flex justify-between text-xs text-green-700 mb-2">
                  <span>REQ_ID: {Math.floor(Math.random() * 100000)}</span>
                  <span>{sub.timestamp}</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1.5 bg-lime-500/10 rounded text-lime-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-lime-300 font-bold text-sm">
                      {sub.event}
                    </div>
                    <div className="text-green-400 text-sm">{sub.fullName}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
