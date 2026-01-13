import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Zap, BookOpen } from "lucide-react";

export default function About() {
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
                Aspiring to serve the nation through IES/GATE, contributing to large-scale engineering infrastructure and innovation.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass-card bg-transparent border-primary/10">
            <CardContent className="pt-6">
              <Zap className="w-10 h-10 text-purple-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Core Passion</h3>
              <p className="text-muted-foreground">
                Deeply interested in Power Systems and Embedded Technologies, finding efficient solutions for modern energy challenges.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass-card bg-transparent border-primary/10">
            <CardContent className="pt-6">
              <BookOpen className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Lifelong Learner</h3>
              <p className="text-muted-foreground">
                Constantly upgrading skills in both hardware design and software programming to stay ahead in the tech curve.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="glass-card p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-6">My Journey</h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              Hello! I am {personalInfo.name}, currently pursuing my Bachelor's degree in Electrical and Electronics Engineering. 
              My journey began with a curiosity about how things work, which quickly evolved into a rigorous pursuit of engineering excellence.
            </p>
            <p>
              I believe that the future belongs to those who can bridge the gap between traditional hardware engineering and modern software capabilities. 
              Whether it's optimizing power grids with IoT or designing efficient embedded controllers, I am driven by the impact technology has on society.
            </p>
            <p>
              When I'm not studying complex circuit theories or coding microcontrollers, I enjoy staying updated with the latest tech trends and working on hobby projects that challenge my problem-solving skills.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
