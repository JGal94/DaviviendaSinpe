import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AppProvider } from "./contexts/AppContext";
import { LoadingScreen } from "./components/LoadingScreen";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Verify from "./pages/Verify";
import VerifyPin from "./pages/VerifyPin";
import Dashboard from "./pages/Dashboard";
import Send from "./pages/Send";
import ConfirmSend from "./pages/ConfirmSend";
import Receive from "./pages/Receive";
import Receipt from "./pages/Receipt";
import History from "./pages/History";
import Contacts from "./pages/Contacts";
import NotFound from "./pages/NotFound";
import Recharge from "./pages/Recharge";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <AppProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/verify" element={<Verify />} />
                <Route path="/verify-pin" element={<VerifyPin />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/send" element={<Send />} />
                <Route path="/confirm-send" element={<ConfirmSend />} />
                <Route path="/receive" element={<Receive />} />
                <Route path="/receipt" element={<Receipt />} />
                <Route path="/history" element={<History />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="/recharge" element={<Recharge />} />
                <Route path="/settings" element={<Settings />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </AppProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
