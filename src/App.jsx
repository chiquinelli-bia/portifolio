import { BrowserRouter, Route, Routes } from "react-router-dom";
import "@/styles/global.css";
import { LandingPage } from "./pages/landingPage";
import { MainLayout } from "./pages/layouts/mainLayout";
import { Projects } from "./pages/projects";
import { ScrollToHash } from "./components/scrollToHash";

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="/outras-obras" element={<Projects />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
