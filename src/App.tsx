import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CallButton } from "@/components/call-button";
import { Seo } from "@/components/seo";
import HomePage from "@/pages/Home";
import ContactsPage from "@/pages/Contacts";
import KonkurentnoePage from "@/pages/Konkurentnoe";
import PredproektPage from "@/pages/Predproekt";
import UslugiPage from "@/pages/Uslugi";
import VyzovElektrikaPage from "@/pages/VyzovElektrika";
import ServicePage from "@/pages/ServicePage";
import SolutionsHub from "@/pages/SolutionsHub";
import SolutionPage from "@/pages/SolutionPage";
import AboutPage from "@/pages/About";
import ObjectsHub from "@/pages/ObjectsHub";
import ObjectPage from "@/pages/ObjectPage";
import BlogHub from "@/pages/BlogHub";
import ArticlePage from "@/pages/ArticlePage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const html = document.documentElement;
    const jump = () => {
      html.style.scrollBehavior = "auto";
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
    };
    jump();
    const frame = requestAnimationFrame(() => {
      jump();
      html.style.scrollBehavior = "";
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  const { pathname } = useLocation();
  return (
    <>
      <ScrollToTop />
      <Seo pathname={pathname} />
      <Analytics route={pathname} path={pathname} />
      <SpeedInsights route={pathname} />
      <div className="min-h-screen bg-white font-sans text-[#15171b] antialiased">
        <SiteHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/uslugi" element={<UslugiPage />} />
          <Route path="/uslugi/:slug" element={<ServicePage />} />
          <Route path="/resheniya" element={<SolutionsHub />} />
          <Route path="/resheniya/:slug" element={<SolutionPage />} />
          <Route path="/obekty" element={<ObjectsHub />} />
          <Route path="/obekty/:slug" element={<ObjectPage />} />
          <Route path="/blog" element={<BlogHub />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="/vyzov-elektrika" element={<VyzovElektrikaPage />} />
          <Route path="/o-kompanii" element={<AboutPage />} />
          <Route path="/predproekt" element={<PredproektPage />} />
          <Route path="/konkurentnoe" element={<KonkurentnoePage />} />
          <Route path="/contacts" element={<ContactsPage />} />
        </Routes>
        <SiteFooter />
        <CallButton />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
