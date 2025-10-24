import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AutoLogout from "./components/AutoLogout"; // ⬅️ for inactivity logout

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <AutoLogout timeout={60000}>
              <Dashboard />
            </AutoLogout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
