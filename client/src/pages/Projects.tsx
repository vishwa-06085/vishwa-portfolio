import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 gradient-text inline-block">Engineering Projects</h1>
        <p className="text-xl text-muted-foreground mb-12">Case studies of applied engineering and problem solving.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col glass-card bg-transparent border-primary/10 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
                <div className="h-48 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <Badge className="bg-primary text-primary-foreground hover:bg-primary">{project.category}</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-white/5 rounded text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="pt-0 flex gap-2">
                  <Button variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                    <Github className="w-4 h-4 mr-2" /> Code
                  </Button>
                  <Button variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                    <ExternalLink className="w-4 h-4 mr-2" /> Demo
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
