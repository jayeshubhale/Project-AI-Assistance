import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/home/Home";
import Dashboard from "./pages/dashboard/Dashboard";
import Navbar from "./components/common/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
