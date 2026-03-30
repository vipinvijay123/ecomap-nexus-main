import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import CitizenDashboard from "./pages/dashboard/CitizenDashboard";
import WorkerDashboard from "./pages/dashboard/WorkerDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import ReportWaste from "./pages/dashboard/ReportWaste";
import MyReports from "./pages/dashboard/MyReports";
import MapView from "./pages/dashboard/MapView";
import WorkerTasks from "./pages/dashboard/WorkerTasks";
import AdminReports from "./pages/dashboard/AdminReports";
import AdminUsers from "./pages/dashboard/AdminUsers";
import AdminAnalytics from "./pages/dashboard/AdminAnalytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Citizen Routes */}
          <Route path="/dashboard/user" element={<DashboardLayout><CitizenDashboard /></DashboardLayout>} />
          <Route path="/dashboard/user/reports" element={<DashboardLayout><MyReports /></DashboardLayout>} />
          <Route path="/dashboard/user/report" element={<DashboardLayout><ReportWaste /></DashboardLayout>} />
          <Route path="/dashboard/user/map" element={<DashboardLayout><MapView /></DashboardLayout>} />

          {/* Worker Routes */}
          <Route path="/dashboard/worker" element={<DashboardLayout><WorkerDashboard /></DashboardLayout>} />
          <Route path="/dashboard/worker/tasks" element={<DashboardLayout><WorkerTasks /></DashboardLayout>} />
          <Route path="/dashboard/worker/map" element={<DashboardLayout><MapView /></DashboardLayout>} />

          {/* Admin Routes */}
          <Route path="/dashboard/admin" element={<DashboardLayout><AdminDashboard /></DashboardLayout>} />
          <Route path="/dashboard/admin/reports" element={<DashboardLayout><AdminReports /></DashboardLayout>} />
          <Route path="/dashboard/admin/users" element={<DashboardLayout><AdminUsers /></DashboardLayout>} />
          <Route path="/dashboard/admin/analytics" element={<DashboardLayout><AdminAnalytics /></DashboardLayout>} />
          <Route path="/dashboard/admin/map" element={<DashboardLayout><MapView /></DashboardLayout>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
