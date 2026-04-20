import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { AuthPage } from "./pages/AuthPage.jsx";
import { Analytics } from "./pages/Analytics.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { JobBoard } from "./pages/JobBoard.jsx";
import { Reminders } from "./pages/Reminders.jsx";
import { Resumes } from "./pages/Resumes.jsx";

const App = () => (
  <Routes>
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/signup" element={<AuthPage mode="signup" />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }
    >
      <Route index element={<Dashboard />} />
      <Route path="board" element={<JobBoard />} />
      <Route path="analytics" element={<Analytics />} />
      <Route path="resumes" element={<Resumes />} />
      <Route path="reminders" element={<Reminders />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
