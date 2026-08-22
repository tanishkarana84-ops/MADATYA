import { BrowserRouter, Routes, Route } from "react-router-dom";

import Allocation from "./pages/Allocation";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Demands from "./pages/Demands";
import Resources from "./pages/Resources";
import Vehicles from "./pages/Vehicles";
import AIReport from "./pages/AIReport";
import PublicMap from "./pages/PublicMap";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/demands" element={<Demands />} />

        <Route path="/resources" element={<Resources />} />

        <Route path="/vehicles" element={<Vehicles />} />

        <Route path="/ai-report" element={<AIReport />} />

        <Route path="/map" element={<PublicMap />} />

        <Route path="/allocation" element={<Allocation />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;