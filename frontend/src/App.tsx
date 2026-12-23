import { Route, Routes } from "react-router-dom";

import "./App.css";
import HomePage from "./pages/public/HomePage";
import Announcements from "./pages/public/Announcements";
import Departments from "./pages/public/Departments";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AnnouncementManagement from "./pages/admin/AnnouncementManagement";
import DepartmentManagement from "./pages/admin/DepartmentManagement";
import Facilities from "./pages/public/Facilities";

function App() {
  return (
    <Routes>
      {/*public routes*/}
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<p>Pages are under construction.</p>} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/departments" element={<Departments />} />

      {/*admin routes*/}
      <Route path="/admin" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/announcements" element={<AnnouncementManagement />} />
      <Route path="/admin/facilities" element={<AdminDashboard />} />
      <Route path="/admin/departments" element={<DepartmentManagement />} />
    </Routes>
  );
}

export default App;
