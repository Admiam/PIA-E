import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "@/app/dashboard/Dashboard.tsx";
// import Dashboard from "@/app/dashboard/dashboard.tsx"; // Keep commented for now

// Create a simple test dashboard component first
// function TestDashboard() {
//     return (
//         <div>
//             <h1>Test Dashboard</h1>
//             <p>This is working! Now we can debug the real dashboard.</p>
//         </div>
//     )
// }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<App />} />
              <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
      </BrowserRouter>
  </StrictMode>,
)