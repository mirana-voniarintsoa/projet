// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Produits from "./pages/Produits";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/"          element={<Navigate to="/produits" replace />} />
            <Route path="/produits"  element={<Produits />} />
            {/* Ajouter d'autres pages ici plus tard */}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
