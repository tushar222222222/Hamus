import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./components/Main";
import About from "./about/About";

export default function App() {
 
 return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
    </>
  )
}