import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

// ✔️ Arquivos TSX não precisam de extensão na importação
import Header from "./components/header.tsx";
import Home from "./pages/home.tsx";
import LoginPage from "./pages/login.tsx";
import Cadastro from "./pages/cadastro.tsx";
import Dashboard from "./pages/Dashboard.tsx";

// ✔️ Se PrivateRoute é JS, mantenha a extensão
import PrivateRoute from "./components/PrivateRoute.js";

// ✔️ auth.js é JS, então mantém a extensão
import { getCurrentUser } from "./services/auth.js";

interface User {
  id: string;
  name: string;
  role: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const u = getCurrentUser();
    setUser(u);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("apevisa_user");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="app-root">
      <Header user={user} onUserChange={setUser} onLogout={handleLogout} />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Tipagem: onLogin recebe um User */}
          <Route path="/login" element={<LoginPage onLogin={setUser} />} />

          <Route path="/cadastro" element={<Cadastro />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute user={user}>
                <Dashboard user={user} />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
