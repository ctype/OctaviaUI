import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';
import { LanguageProvider } from '@/components/LanguageProvider';
import TopBar from '@/components/TopBar';
import BottomNav from '@/components/BottomNav';
import Home from '@/pages/Home';
import Tasks from '@/pages/Tasks';
import Weather from '@/pages/Weather';
import MarketPrice from '@/pages/MarketPrice';
import Help from '@/pages/Help';
import MyFarm from '@/pages/MyFarm';
import Comparison from '@/pages/Comparison';
import Settings from '@/pages/Settings';
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tasks" component={Tasks} />
      <Route path="/weather" component={Weather} />
      <Route path="/price" component={MarketPrice} />
      <Route path="/help" component={Help} />
      <Route path="/farm" component={MyFarm} />
      <Route path="/comparison" component={Comparison} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <LanguageProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-background">
              <TopBar
                farmerName="Ramesh Kumar"
                location="Palghar, Maharashtra"
                farmDetails="Groundnut - 2 Acres"
              />
              <main className="pt-6">
                <Router />
              </main>
              <BottomNav />
            </div>
            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </I18nextProvider>
    </QueryClientProvider>
  );
}

export default App;
