import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { educationApi, experienceApi } from "@/lib/api";
import { displayDateRange } from "@/lib/date-utils";
import { education as fallbackEdu, experiences as fallbackExp } from "@/lib/data";
import { GraduationCap, Briefcase } from "lucide-react";

export default function Education() {
  const [education, setEducation] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([educationApi.get(), experienceApi.get()])
      .then(([edu, exp]) => { setEducation(edu); setExperiences(exp); })
      .catch(() => { setEducation(fallbackEdu as any[]); setExperiences(fallbackExp as any[]); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex justify-center py-40">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-12 gradient-text inline-block">Education & Experience</h1>

        <div className="space-y-16">
          {/* Academic Background */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="text-2xl font-bold">Academic Background</h2>
            </div>
            <div className="space-y-8 pl-4 border-l-2 border-primary/20">
              {education.map((edu, index) => (
                <motion.div key={edu._id || index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                  <div className="glass-card p-6 rounded-xl hover:border-primary/30 transition-colors">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                      <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                      <span className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                        {displayDateRange(edu.startDate, edu.endDate, edu.year)}
                      </span>
                    </div>
                    <p className="text-lg text-muted-foreground mb-1">{edu.institution}</p>
                    {edu.cgpa && <p className="text-sm text-primary mb-1">CGPA: {edu.cgpa}</p>}
                    <p className="text-sm text-gray-400">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-8 h-8 text-purple-500" />
              <h2 className="text-2xl font-bold">Experience & Workshops</h2>
            </div>
            <div className="space-y-8 pl-4 border-l-2 border-purple-500/20">
              {experiences.map((exp, index) => (
                <motion.div key={exp._id || index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-purple-500" />
                  <div className="glass-card p-6 rounded-xl hover:border-purple-500/30 transition-colors">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                      <span className="text-sm font-mono text-purple-400 bg-purple-500/10 px-2 py-1 rounded">
                        {displayDateRange(exp.startDate, exp.endDate, exp.period)}
                      </span>
                    </div>
                    <p className="text-lg text-muted-foreground mb-2">{exp.company}</p>
                    <p className="text-sm text-gray-400">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
