import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TokenUsageTablePage from "./pages/TokenUsageTablePage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-indigo-600 text-white p-4 flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "font-bold" : "")}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/usages"
            className={({ isActive }) => (isActive ? "font-bold" : "")}
          >
            All Usages
          </NavLink>
        </nav>
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/usages" element={<TokenUsageTablePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
