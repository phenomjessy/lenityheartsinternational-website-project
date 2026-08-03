import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProgramsPage from "./pages/ProgramsPage";
import GetInvolvedPage from "./pages/GetInvolvedPage";
import TeamPage from "./pages/TeamPage";
import MediaPage from "./pages/MediaPage";
import MediaArticlePage from "./pages/MediaArticlePage";
import MhasiUpdatesPage from "./pages/MhasiUpdatesPage";
import MhasiLaunchUpdatePage from "./pages/MhasiLaunchUpdatePage";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/media/:slug" element={<MediaArticlePage />} />
            <Route path="/mhasi-updates" element={<MhasiUpdatesPage />} />
            <Route path="/mhasi-updates/mhasi-2026-official-launch" element={<MhasiLaunchUpdatePage />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
