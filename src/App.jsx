import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Destinations from "./pages/Destinations";
import Planner from "./pages/Planner";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/planner" element={<Planner />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
