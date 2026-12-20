import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import { useLanguage } from "./hooks/useLanguage";
import { useTheme } from "./hooks/useTheme";
import DuAn from "./pages/DuAn";
import GiayPhep from "./pages/GiayPhep";
import Home from "./pages/Home";
import KhongTimThay from "./pages/KhongTimThay";
import LienHe from "./pages/LienHe";
import RiengTu from "./pages/RiengTu";
import TienIch from "./pages/TienIch";

function App() {
  const { t } = useLanguage();
  const { themePref, isDark, setThemePref } = useTheme();

  return (
    <div
      className="min-h-dvh flex flex-col"
      style={{ backgroundColor: "var(--sn-bg)", color: "var(--sn-ink)" }}
    >
      <ScrollToTop />

      <a
        href="#noi-dung-chinh"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[4px] focus:px-4 focus:py-3 focus:text-[16px] focus:font-medium focus:bg-sn-purple focus:text-white focus:shadow-xl"
      >
        {t.skipToContent}
      </a>

      <Navbar themePref={themePref} setThemePref={setThemePref} />

      <Routes>
        <Route path="/" element={<Home isDark={isDark} />} />
        <Route path="/duan" element={<DuAn />} />
        <Route path="/tienich" element={<TienIch />} />
        <Route path="/lienhe" element={<LienHe />} />
        <Route path="/giayphep" element={<GiayPhep />} />
        <Route path="/riengtu" element={<RiengTu />} />
        {/* Chuyển hướng đường dẫn gộp cũ /phaply sang /giayphep */}
        <Route path="/phaply" element={<Navigate to="/giayphep" replace />} />
        <Route path="*" element={<KhongTimThay />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
