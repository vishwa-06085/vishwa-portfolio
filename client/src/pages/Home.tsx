import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, User, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { profileApi, resumeUrls } from "@/lib/api";
import { personalInfo as fallback } from "@/lib/data";
import heroBg from "@assets/generated_images/abstract_dark_engineering_background.png";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    profileApi.get().then(setProfile).catch(() => {});
  }, []);

  const name = profile?.name || fallback.name;
  const title = profile?.title || fallback.title;
  const tagline = profile?.tagline || fallback.tagline;
  const about = profile?.about || fallback.about;
  const photoUrl = profile?.photoUrl || "";
  const resumeUrl = profile?.resumeUrl || "";

  return (
    <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Engineering Background" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Top-right portrait — absolute, desktop only */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="hidden md:block absolute top-8 right-20 z-10"
      >
        <div className="relative w-[300px] h-[300px]">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-3 border border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute inset-7 rounded-full overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/30">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={name}
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 15%" }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            ) : (
              <img
                src="/images/profile.jpg"
                alt={name}
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 15%" }}
                onError={(e) => {
                  const el = e.currentTarget.parentElement!;
                  el.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-primary/10"><svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></div>`;
                }}
              />
            )}
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Text — full width, left aligned */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="inline-block px-3 py-1 mb-4 border border-primary/30 rounded-full bg-primary/10 text-primary text-sm font-medium"
          >
            Aspiring Software & Embedded Engineer
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
            Hi, I'm <span className="gradient-text text-glow">{name}</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8 font-light">{title}</h2>

          <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
            {tagline}. {about}
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex md:hidden justify-center my-8"
          >
            <div className="relative w-52 h-52">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-full blur-2xl" />
              <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-3 border border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-primary/40 shadow-xl shadow-primary/30">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={name}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "center 15%" }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                ) : (
                  <img
                    src="/images/profile.jpg"
                    alt={name}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "center 15%" }}
                    onError={(e) => {
                      const el = e.currentTarget.parentElement!;
                      el.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-primary/10"><svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></div>`;
                    }}
                  />
                )}
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/projects">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                View Projects <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            {resumeUrl ? (
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={resumeUrls.view} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" className="border-primary/20 hover:bg-primary/10 hover:text-primary">
                    <ExternalLink className="mr-2 w-4 h-4" /> View Resume
                  </Button>
                </a>
                <a href={resumeUrls.download}>
                  <Button variant="outline" size="lg" className="border-primary/20 hover:bg-primary/10 hover:text-primary">
                    <Download className="mr-2 w-4 h-4" /> Download Resume
                  </Button>
                </a>
              </div>
            ) : (
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-primary/20 hover:bg-primary/10 hover:text-primary">
                  Contact Me
                </Button>
              </Link>
            )}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
