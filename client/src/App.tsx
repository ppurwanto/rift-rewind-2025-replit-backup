import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Entry from "@/pages/Entry";
import HomePage from "@/pages/HomePage";
import Leaderboard from "@/pages/Leaderboard";
import HexploitShowdown from "@/pages/HexploitShowdown";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Entry} />
      <Route path="/home" component={HomePage} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/mini-game" component={HexploitShowdown} />
      <Route path="/lol-wrapped">
        {() => <div className="min-h-screen bg-background flex items-center justify-center text-2xl">LoL Wrapped - Coming Soon!</div>}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
