import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { projectsApi } from "@/lib/api";
import { projects as fallback } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Star } from "lucide-react";

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi.getPublic()
      .then(setProjects)
      .catch(() => setProjects(fallback as any[]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 gradient-text inline-block">Engineering Projects</h1>
        <p className="text-xl text-muted-foreground mb-12">Case studies of applied engineering and problem solving.</p>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project._id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col glass-card bg-transparent border-primary/10 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
                  <div className="h-48 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                    <img
                      src={project.imageUrl || project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"; }}
                    />
                    <div className="absolute top-4 left-4 z-20 flex gap-2">
                      <Badge className="bg-primary text-primary-foreground hover:bg-primary">{project.category}</Badge>
                      {project.featured && <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mt-0.5" />}
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech?.map((tech: string, idx: number) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-white/5 rounded text-gray-300">{tech}</span>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="pt-0 flex gap-2">
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                          <Github className="w-4 h-4 mr-2" /> Code
                        </Button>
                      </a>
                    ) : (
                      <Button variant="outline" size="sm" className="flex-1 border-primary/20 hover:bg-primary/10" disabled>
                        <Github className="w-4 h-4 mr-2" /> Code
                      </Button>
                    )}
                    {project.demoUrl ? (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                          <ExternalLink className="w-4 h-4 mr-2" /> Demo
                        </Button>
                      </a>
                    ) : (
                      <Button variant="outline" size="sm" className="flex-1 border-primary/20 hover:bg-primary/10" disabled>
                        <ExternalLink className="w-4 h-4 mr-2" /> Demo
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
