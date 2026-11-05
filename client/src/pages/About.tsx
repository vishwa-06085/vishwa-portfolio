import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profileApi } from "@/lib/api";
import { personalInfo } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Zap, BookOpen } from "lucide-react";

export default function About() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    profileApi.get().then(setProfile).catch(() => {});
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-8 gradient-text inline-block">About Me</h1>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="glass-card bg-transparent border-primary/10">
            <CardContent className="pt-6">
              <Target className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Career Vision</h3>
              <p className="text-muted-foreground">
                To build a strong foundation in the IT industry by working in a reputed organization, gaining hands-on experience and deep technical expertise, and eventually leveraging this knowledge to create innovative, scalable technology-driven products and ventures.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass-card bg-transparent border-primary/10">
            <CardContent className="pt-6">
              <Zap className="w-10 h-10 text-purple-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Core Passion</h3>
              <p className="text-muted-foreground">
                 Passionate about building technology-driven solutions by combining electrical engineering and software development, with a strong interest in creating scalable and efficient real-world applications.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass-card bg-transparent border-primary/10">
            <CardContent className="pt-6">
              <BookOpen className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Lifelong Learner</h3>
              <p className="text-muted-foreground">
                Continuously learning and upgrading skills in software development, electrical engineering, and emerging technologies to stay adaptable and relevant in a fast-evolving tech ecosystem.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="glass-card p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-6">My Journey</h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              {profile?.about
                ? `Hello! I am ${profile.name || personalInfo.name}. ${profile.about}`
                : `Hello! I am ${personalInfo.name}, currently pursuing my Bachelor’s degree in Electrical and Electronics Engineering. My journey began with a curiosity about technology and problem-solving, which gradually shaped my interest in both engineering fundamentals and modern software development.`}
            </p>
            <p>
              I strongly believe that impactful innovation happens at the intersection of hardware and software. 
                From embedded systems to full-stack web applications, I enjoy building solutions that are practical, scalable, and aligned with real-world needs..
            </p>
            <p>
              Beyond academics, I actively explore emerging technologies, strengthen my programming skills, and work on personal projects that challenge my logical thinking and creativity. 
                I am driven by continuous learning and the goal of creating technology-driven products with real impact.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
