import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Globe, Layers, Calendar, CheckCircle2 } from "lucide-react";
import { api, insertContactMessageSchema, type ContactInput } from "@shared/routes";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useContactForm } from "@/hooks/use-contact";
import specialAdvisorImg from "@assets/image_1771863138106.png";
import projectDirectorImg from "@assets/image_1771863145744.png";
import businessAdvisorImg from "@assets/image_1771863150898.png";
import eventMasterImg from "@assets/image_1771868240885.png";
import fieldOperativeImg from "@assets/image_1771868274874.png";
import headOfAdminImg from "@assets/IMG-20260220-WA0091_1771868319411.jpg";
import maraStreetExpoImg from "@assets/image_1771868410116.png";
import busanaImg from "@assets/image_1771868422431.png";
import pakistanIndependenceImg from "@assets/image_1771868463384.png";
import aseanFashionImg from "@assets/image_1771868482763.png";

export default function Landing() {
  const contactMutation = useContactForm();
  
  const form = useForm<ContactInput>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: ContactInput) => {
    contactMutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-50 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] opacity-30" />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="flex w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              Innovating Media Since 2008
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] mb-6 tracking-tight">
              Where Media Meets <span className="text-gradient">Innovation</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Elevating Media, Events & Brand Experiences through cutting-edge strategies and immersive storytelling.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 shadow-lg shadow-primary/25"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Work With Us
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 h-12 border-border hover:bg-secondary/10 hover:text-secondary hover:border-secondary/50"
                onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Portfolio
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
             {/* Abstract Hero Graphic */}
             <div className="relative w-full aspect-square rounded-full border border-white/5 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm p-8 flex items-center justify-center tech-glow">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-3xl" />
               
               {/* Decorative Circles */}
               <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-primary rounded-full blur-2xl opacity-40 animate-pulse" />
               <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-secondary rounded-full blur-2xl opacity-30 animate-bounce" style={{ animationDuration: '4s' }} />
               
               {/* Image with funky overlay */}
               <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 rotate-3 hover:rotate-0 transition-all duration-700">
                 <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 mix-blend-overlay z-10" />
                 <img 
                   src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" 
                   alt="Digital Innovation" 
                   className="w-full h-full object-cover"
                 />
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Our Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions designed to elevate your brand across every channel.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={Globe}
              title="Media & Broadcasting"
              description="Full-scale media production and broadcasting services that tell your story with cinematic quality and engagement."
              delay={0}
            />
            <ServiceCard 
              icon={Layers}
              title="Hybrid Campaigns"
              description="Integrated advertising strategies bridging digital and physical worlds for maximum reach and impact."
              delay={0.1}
            />
            <ServiceCard 
              icon={Calendar}
              title="Event Management"
              description="From corporate galas to large-scale public concerts, we organize memorable experiences that resonate."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            {/* corporate office modern meeting */}
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
              alt="Our Office"
              className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
              15+ Years of <span className="text-primary">Impact</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              MAW Media Networks isn't just an agency; we are architects of experience. With over a decade and a half of expertise, we've delivered high-impact media solutions, executed flawless government events, produced private concerts, and launched digital campaigns that move the needle.
            </p>
            <ul className="space-y-4">
              {[
                "Strategic Government Partnerships",
                "High-Profile Corporate Events",
                "Cross-Platform Digital Campaigns"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-foreground font-medium">
                  <CheckCircle2 className="w-5 h-5 text-secondary mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Portfolio / Experience Section */}
      <section id="experience" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Featured Work</h2>
              <p className="text-muted-foreground">Highlights from our extensive portfolio.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard 
              title="ASEAN Fashion And Culture Diplomacy 2025"
              category="International Diplomacy"
              image={aseanFashionImg}
              delay={0}
            />
            
            <ProjectCard 
              title="Pakistan Independence Day 2019"
              category="International Celebration"
              image={pakistanIndependenceImg}
              delay={0.1}
            />
            
            <ProjectCard 
              title="MARA Street Expo 2016"
              category="Public Event"
              image={maraStreetExpoImg}
              delay={0.2}
            />
            
            <ProjectCard 
              title="Mangala Resorts Branding"
              category="Hospitality Media"
              image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800"
              delay={0.3}
            />
            
            <ProjectCard 
              title="Kuantan Business Hub"
              category="Local Development"
              image={busanaImg}
              delay={0.4}
            />
            
            <ProjectCard 
              title="3 Divas Concert"
              category="Live Entertainment"
              image="https://images.unsplash.com/photo-1459749411177-287ce3276916?auto=format&fit=crop&q=80&w=800"
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-card/30 border-t border-border/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-16">The Minds Behind MAW</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              {
                name: "Dato' Seri Suhaimi Yaacob",
                role: "Special Advisor",
                image: specialAdvisorImg
              },
              {
                name: "Usman Nisar Chaudry",
                role: "International Project Director",
                image: projectDirectorImg
              },
              {
                name: "CC Wong",
                role: "Business Advisor",
                image: businessAdvisorImg
              },
              {
                name: "Mohd Hafizan Alimuddin",
                role: "Event Master",
                image: eventMasterImg
              },
              {
                name: "Siti Adawiah Ismail",
                role: "Field Operative / Manager",
                image: fieldOperativeImg
              },
              {
                name: "Amirul Azhar Ramli",
                role: "Head of Administration",
                image: headOfAdminImg
              }
            ].map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-2xl border border-border group-hover:border-primary transition-all duration-500 shadow-xl group-hover:shadow-primary/20">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-1">{member.name}</h4>
                <p className="text-primary font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">
            Let's Build Something <br/><span className="text-primary">Impactful</span> Together.
          </h2>
          <Button 
            size="lg" 
            className="mt-8 bg-foreground text-background hover:bg-white/90 rounded-full px-10 h-14 text-lg font-bold"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start a Project
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="glass-card rounded-3xl p-8 md:p-12 border border-border/50">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold font-display mb-4">Get in Touch</h2>
              <p className="text-muted-foreground">Tell us about your project or event.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-background/50 border-border focus:border-primary" {...field} />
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
                          <Input placeholder="john@example.com" className="bg-background/50 border-border focus:border-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your project..." 
                          className="min-h-[150px] bg-background/50 border-border focus:border-primary resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-medium bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
