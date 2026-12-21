import { Route, Routes } from "react-router-dom";

import "./App.css";
import HomePage from "./pages/public/HomePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<p>Pages are under construction.</p>} />
    </Routes>
  );
}

export default App;
