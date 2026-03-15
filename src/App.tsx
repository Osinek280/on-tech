import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { AluminumSillsPage } from "./pages/AluminumSillsPage";
import { AboutPage } from "./pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/nasza-oferta/parapety-aluminiowe"
          element={<AluminumSillsPage />}
        />
        <Route path="/o-firmie" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
