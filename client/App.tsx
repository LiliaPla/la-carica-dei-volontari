import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dogs from "./pages/Dogs";
import DogDetail from "./pages/DogDetail";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/dogs" element={<Dogs />} />
        <Route path="/dog/:id" element={<DogDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
