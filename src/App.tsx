import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { initAuth } from "@/lib/auth";

import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Book from "@/pages/book";
import Success from "@/pages/success";
import Login from "@/pages/login";
import DoctorDashboard from "@/pages/doctor-dashboard";
import AdminDashboard from "@/pages/admin-dashboard";
import { getAuthToken } from "@/lib/auth";

const queryClient = new QueryClient();

function ProtectedRoute({ component: Component, adminOnly = false, doctorName }: { component: any, adminOnly?: boolean, doctorName?: string }) {
  const token = getAuthToken();
  if (!token) {
    return <Redirect to="/login" />;
  }
  return <Component doctorName={doctorName} />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/book" component={Book} />
      <Route path="/success/:id" component={Success} />
      <Route path="/login" component={Login} />
      
      <Route path="/dashboard/himani">
        {() => <ProtectedRoute component={DoctorDashboard} doctorName="Dr. Himani Agrawal" />}
      </Route>
      <Route path="/dashboard/ankit">
        {() => <ProtectedRoute component={DoctorDashboard} doctorName="Dr. Ankit Gupta" />}
      </Route>
      <Route path="/admin">
        {() => <ProtectedRoute component={AdminDashboard} adminOnly={true} />}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    initAuth();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
