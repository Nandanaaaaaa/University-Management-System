import { Route, Routes } from "react-router-dom";

import "./App.css";
import HomePage from "./pages/public/HomePage";
import Announcements from "./pages/public/Announcements";
import Departments from "./pages/public/Departments";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<p>Pages are under construction.</p>} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/facilities" element={<HomePage />} />
      <Route path="/departments" element={<Departments />} />
    </Routes>
  );
}

export default App;
