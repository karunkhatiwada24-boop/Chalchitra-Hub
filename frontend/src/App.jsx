import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TermsAndConditions from "./pages/TermsAndConditions";
import NotFound from "./pages/NotFound";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Watchlist from "./pages/Watchlist";
import Catalog from "./pages/Catalog";
import Studio from "./pages/Studio";
import Profile from "./pages/Profile";
import FilmReviews from "./pages/FilmReviews";
import MovieDetails from "./pages/MovieDetails";
import { api } from "./api/client";

export default function App() {
  useEffect(() => {
    api("/health").catch(() => null);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/catalog/:id" element={<FilmReviews />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Route>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
