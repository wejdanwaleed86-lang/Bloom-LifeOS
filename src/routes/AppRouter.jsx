import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Quran from "../pages/Quran";
import Tasks from "../pages/Tasks";
import Prayer from "../pages/Prayer";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/quran" element={<Quran />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/prayer" element={<Prayer />} />
      </Routes>
    </BrowserRouter>
  );
}
