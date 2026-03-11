import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { AluminumSillsPage } from "./pages/AluminumSillsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/nasza-oferta/parapety-aluminiowe"
          element={<AluminumSillsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
