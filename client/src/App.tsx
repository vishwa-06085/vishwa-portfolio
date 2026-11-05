import { Switch, Route, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/useAuth";
import Layout from "@/components/layout/Layout";

// Public pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Skills from "@/pages/Skills";
import Projects from "@/pages/Projects";
import Education from "@/pages/Education";
import Certificates from "@/pages/Certificates";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

// Admin pages
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProjects from "@/pages/admin/Projects";
import AdminSkills from "@/pages/admin/Skills";
import AdminCertificates from "@/pages/admin/Certificates";
import AdminEducation from "@/pages/admin/Education";
import AdminExperience from "@/pages/admin/Experience";
import AdminProfile from "@/pages/admin/Profile";
import AdminResume from "@/pages/admin/Resume";
import AdminMessages from "@/pages/admin/Messages";

function PublicRouter() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/skills" component={Skills} />
        <Route path="/projects" component={Projects} />
        <Route path="/education" component={Education} />
        <Route path="/certificates" component={Certificates} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Switch>
          {/* Admin routes — no Layout wrapper */}
          <Route path="/admin/login" component={AdminLogin} />
          <Route path="/admin" component={AdminDashboard} />
          <Route path="/admin/dashboard">
            <Redirect to="/admin" />
          </Route>
          <Route path="/admin/projects" component={AdminProjects} />
          <Route path="/admin/skills" component={AdminSkills} />
          <Route path="/admin/certificates" component={AdminCertificates} />
          <Route path="/admin/education" component={AdminEducation} />
          <Route path="/admin/experience" component={AdminExperience} />
          <Route path="/admin/profile" component={AdminProfile} />
          <Route path="/admin/resume" component={AdminResume} />
          <Route path="/admin/messages" component={AdminMessages} />

          {/* Public routes */}
          <Route component={PublicRouter} />
        </Switch>
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
