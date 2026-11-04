import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { projectsApi, skillsApi, certificatesApi, educationApi, experienceApi } from "@/lib/api";
import { FolderKanban, Wrench, Award, GraduationCap, Briefcase, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ projects: 0, skills: 0, certificates: 0, education: 0, experience: 0 });

  useEffect(() => {
    Promise.all([
      projectsApi.getAll(),
      skillsApi.get(),
      certificatesApi.get(),
      educationApi.get(),
      experienceApi.get(),
    ]).then(([p, s, c, e, ex]) =>
      setCounts({ projects: p.length, skills: s.length, certificates: c.length, education: e.length, experience: ex.length })
    ).catch(() => {});
  }, []);

  const stats = [
    { label: "Projects", value: counts.projects, icon: FolderKanban, href: "/admin/projects", color: "text-blue-400" },
    { label: "Skill Groups", value: counts.skills, icon: Wrench, href: "/admin/skills", color: "text-purple-400" },
    { label: "Certificates", value: counts.certificates, icon: Award, href: "/admin/certificates", color: "text-yellow-400" },
    { label: "Education", value: counts.education, icon: GraduationCap, href: "/admin/education", color: "text-green-400" },
    { label: "Experience", value: counts.experience, icon: Briefcase, href: "/admin/experience", color: "text-orange-400" },
  ];

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-heading">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome to Vishwa Portfolio CMS</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {stats.map(({ label, value, icon: Icon, href, color }) => (
            <Link key={href} href={href}>
              <a className="glass-card p-5 rounded-xl hover:border-primary/30 transition-all block group">
                <Icon className={`w-6 h-6 mb-3 ${color}`} />
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
              </a>
            </Link>
          ))}
        </div>

        <div className="glass-card p-6 rounded-xl">
          <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/admin/projects", label: "Manage Projects" },
              { href: "/admin/skills", label: "Manage Skills" },
              { href: "/admin/certificates", label: "Manage Certificates" },
              { href: "/admin/profile", label: "Update Profile" },
              { href: "/admin/messages", label: "View Messages" },
            ].map(({ href, label }) => (
              <Link key={href} href={href}>
                <a className="flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors text-sm font-medium">
                  {label} <ExternalLink className="w-4 h-4" />
                </a>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 glass-card p-6 rounded-xl">
          <h2 className="text-lg font-bold mb-2">View Public Portfolio</h2>
          <p className="text-sm text-muted-foreground mb-4">Changes you make here are reflected live on your public portfolio.</p>
          <a href="/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-lg text-sm font-medium transition-colors">
            Open Portfolio <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </AdminLayout>
  );
}
