import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 gradient-text inline-block">Technical Skills</h1>
        <p className="text-xl text-muted-foreground mb-12">A comprehensive toolkit spanning hardware and software domains.</p>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 gap-6"
        >
          {skills.map((skillGroup, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full glass-card bg-transparent border-primary/10 hover:border-primary/30 transition-colors">
                <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                  <div className="p-2 bg-primary/10 rounded-lg mr-4">
                    <skillGroup.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">{skillGroup.category}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-secondary/50 border border-white/5 rounded-full text-sm text-foreground/90 hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
