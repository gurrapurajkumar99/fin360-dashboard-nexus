
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Homepage } from "./pages/Homepage";
import Index from "./pages/Index";
import { RegisterForm } from "./components/RegisterForm";
import { ImprovedLoginForm } from "./components/ImprovedLoginForm";
import { LoansPage } from "./pages/LoansPage";
import { CardsPage } from "./pages/CardsPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { InvestmentsPage } from "./pages/InvestmentsPage";
import { InsurancePage } from "./pages/InsurancePage";
import { AccountsPage } from "./pages/AccountsPage";
import { TaxPage } from "./pages/TaxPage";
import { ReportsPage } from "./pages/ReportsPage";
import { RewardsPage } from "./pages/RewardsPage";
import { SupportPage } from "./pages/SupportPage";
import { SettingsPage } from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/login" element={<ImprovedLoginForm />} />
            <Route path="/dashboard" element={<Index />} />
            <Route path="/loans" element={<LoansPage />} />
            <Route path="/cards" element={<CardsPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/investments" element={<InvestmentsPage />} />
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route path="/tax" element={<TaxPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/rewards" element={<RewardsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
