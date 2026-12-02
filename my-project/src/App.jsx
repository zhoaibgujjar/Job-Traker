import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import Applications from "./pages/Applications";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

const INITIAL_JOBS = [
  {
    id: "1",
    company: "Google",
    title: "Frontend Developer",
    location: "Karachi, Pakistan",
    jobType: "Full-time",
    status: "Applied",
    salary: "$120k",
    notes: "Work on cutting-edge web technologies and build amazing products.",
    createdAt: "2026-11-27T10:00:00Z",
    logoUrl: "",
  },
  {
    id: "2",
    company: "Microsoft",
    title: "React Developer",
    location: "Lahore, Pakistan",
    jobType: "Full-time",
    status: "Interview",
    salary: "$115k",
    notes: "Join Microsoft and be part of innovation.",
    createdAt: "2026-11-25T10:00:00Z",
    logoUrl: "",
  },
  {
    id: "3",
    company: "Airbnb",
    title: "UI Developer",
    location: "Islamabad, Pakistan",
    jobType: "Remote",
    status: "Rejected",
    salary: "$110k",
    notes: "Create better experiences for travelers.",
    createdAt: "2026-11-22T10:00:00Z",
    logoUrl: "",
  },
  {
    id: "4",
    company: "Amazon",
    title: "Full Stack Developer",
    location: "Karachi, Pakistan",
    jobType: "Full-time",
    status: "Offer",
    salary: "$130k",
    notes: "Build scalable solutions at Amazon.",
    createdAt: "2026-11-17T10:00:00Z",
    logoUrl: "",
  },
];

const JOBS_STORAGE_KEY = "jobtracker_jobs_v1";
const SETTINGS_STORAGE_KEY = "jobtracker_settings_v1";
const GUEST_STORAGE_KEY = "jobtracker_guest_session_v1";

function loadInitialJobs() {
  try {
    const saved = localStorage.getItem(JOBS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read errors and fall back to sample data
  }
  return INITIAL_JOBS;
}

function loadSettings() {
  try {
    const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Ignore storage read errors
  }
  return { userName: "", weeklyGoal: 5 };
}

function loadGuestSession() {
  try {
    return localStorage.getItem(GUEST_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export default function App() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [jobs, setJobs] = useState(loadInitialJobs);
  const [settings, setSettings] = useState(loadSettings);
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [isGuest, setIsGuest] = useState(loadGuestSession);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(jobs));
    } catch {
      // Ignore storage write errors
    }
  }, [jobs]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage write errors
    }
  }, [settings]);

  const handleGuestLogin = () => {
    setIsGuest(true);
    try {
      localStorage.setItem(GUEST_STORAGE_KEY, "true");
    } catch {
      // Ignore storage write errors
    }
  };

  const handleLogout = async () => {
    setIsGuest(false);
    try {
      localStorage.removeItem(GUEST_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (firebaseUser) {
      await signOut(auth);
    }
  };

  const handleSaveJob = (jobData) => {
    setJobs((prev) => {
      const exists = prev.some((item) => item.id === jobData.id);
      return exists
        ? prev.map((item) => (item.id === jobData.id ? jobData : item))
        : [jobData, ...prev];
    });
  };

  const handleDeleteJob = (id) => {
    setJobs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleStatusChange = (id, nextStatus) => {
    setJobs((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item
      )
    );
  };

  const handleResetSampleJobs = () => setJobs(INITIAL_JOBS);
  const handleClearAllJobs = () => setJobs([]);

  const isAuthenticated = Boolean(firebaseUser || isGuest);
  const activeUserName =
    settings.userName || firebaseUser?.displayName || (isGuest ? "Guest" : "");
  const activeUserEmail =
    firebaseUser?.email || (isGuest ? "Guest Demo Mode" : "");

  if (!authReady && !isGuest) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-medium text-gray-600">
        Loading JobTracker...
      </div>
    );
  }

  if (location.pathname === "/login") {
    if (isAuthenticated) {
      return <Navigate to="/" replace />;
    }
    return <Login onGuestLogin={handleGuestLogin} />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
          userName={activeUserName}
          userEmail={activeUserEmail}
          onLogout={handleLogout}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    jobs={jobs}
                    onSaveJob={handleSaveJob}
                    onDeleteJob={handleDeleteJob}
                    onStatusChange={handleStatusChange}
                  />
                }
              />
              <Route
                path="/add-job"
                element={
                  <AddJob
                    jobs={jobs}
                    onSaveJob={handleSaveJob}
                    onDeleteJob={handleDeleteJob}
                    onStatusChange={handleStatusChange}
                  />
                }
              />
              <Route
                path="/applications"
                element={
                  <Applications
                    jobs={jobs}
                    onSaveJob={handleSaveJob}
                    onDeleteJob={handleDeleteJob}
                    onStatusChange={handleStatusChange}
                  />
                }
              />
              <Route
                path="/statistics"
                element={
                  <Statistics jobs={jobs} weeklyGoal={settings.weeklyGoal} />
                }
              />
              <Route
                path="/settings"
                element={
                  <Settings
                    settings={settings}
                    onUpdateSettings={setSettings}
                    jobCount={jobs.length}
                    onResetSample={handleResetSampleJobs}
                    onClearAll={handleClearAllJobs}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
