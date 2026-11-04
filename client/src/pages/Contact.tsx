import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { messagesApi, profileApi } from "@/lib/api";
import { personalInfo } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Github, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().trim().min(2, {
    message: "Name must be at least 2 characters.",
  }).max(100, { message: "Name must be 100 characters or fewer." }),
  email: z.string().trim().email({
    message: "Please enter a valid email address.",
  }).max(254, { message: "Email must be 254 characters or fewer." }),
  message: z.string().trim().min(10, {
    message: "Message must be at least 10 characters.",
  }).max(5000, { message: "Message must be 5000 characters or fewer." }),
  website: z.string().max(0),
});

export default function Contact() {
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [submissionStatus, setSubmissionStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    profileApi.get().then(setProfile).catch(() => {});
  }, []);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmissionStatus(null);
    try {
      await messagesApi.submit(values);
      form.reset();
      setSubmissionStatus({ type: "success", message: "Thanks for reaching out. Your message has been sent." });
      toast({ title: "Message Sent!", description: "Thanks for reaching out. I'll get back to you soon." });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send your message. Please try again.";
      setSubmissionStatus({ type: "error", message });
      toast({ title: "Message not sent", description: message, variant: "destructive" });
    }
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 gradient-text inline-block">Get In Touch</h1>
        <p className="text-xl text-muted-foreground mb-12">I'm always open to discussing engineering projects and opportunities.</p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="glass-card bg-transparent border-primary/10">
              <CardContent className="pt-6 flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email</h3>
                  <a
                    href={profile?.social?.email || (profile?.email ? `mailto:${profile.email}` : personalInfo.social.email)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {profile?.email || personalInfo.email}
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card bg-transparent border-primary/10">
              <CardContent className="pt-6 flex items-start space-x-4">
                <div className="p-3 bg-purple-500/10 rounded-full text-purple-500">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">LinkedIn</h3>
                  <a href={profile?.social?.linkedin || personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-purple-500 transition-colors">
                    Connect on LinkedIn
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card bg-transparent border-primary/10">
              <CardContent className="pt-6 flex items-start space-x-4">
                <div className="p-3 bg-white/10 rounded-full text-white">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">GitHub</h3>
                  <a href={profile?.social?.github || personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                    View Repositories
                  </a>
                </div>
              </CardContent>
            </Card>

             <Card className="glass-card bg-transparent border-primary/10">
              <CardContent className="pt-6 flex items-start space-x-4">
                <div className="p-3 bg-green-500/10 rounded-full text-green-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Phone</h3>
                  <p className="text-muted-foreground">
                    {profile?.phone || personalInfo.phone}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <input
                    type="text"
                    autoComplete="off"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                    {...form.register("website")}
                  />
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} className="bg-background/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" {...field} className="bg-background/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Let's discuss a project..." className="min-h-[120px] bg-background/50 border-white/10" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {submissionStatus && (
                    <p
                      role={submissionStatus.type === "success" ? "status" : "alert"}
                      className={submissionStatus.type === "success" ? "text-sm text-green-400" : "text-sm text-destructive"}
                    >
                      {submissionStatus.message}
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {form.formState.isSubmitting ? "Sending…" : "Send Message"}
                    {!form.formState.isSubmitting && <Send className="w-4 h-4 ml-2" />}
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
