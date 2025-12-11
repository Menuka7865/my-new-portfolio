import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, Code2, Coffee } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Code2, label: "Projects", value: "10+" },
    { icon: Coffee, label: "Technologies", value: "15+" },
    { icon: Calendar, label: "Years Coding", value: "3+" },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know me better
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-0 gradient-bg rounded-2xl opacity-20 blur-2xl" />
              <div className="relative glass rounded-2xl p-8 h-full flex flex-col justify-center">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Colombo, Sri Lanka</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>3rd Year Computing Student</span>
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                  <div className="grid grid-cols-3 gap-4">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      >
                        <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                        <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold">
              A passionate developer crafting digital experiences
            </h3>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                I'm a third-year Computing and Information Systems student at Sabaragamuwa 
                University of Sri Lanka, passionate about leveraging emerging technologies 
                to solve real-world problems.
              </p>
              <p>
                My journey in tech began with curiosity about how software shapes our daily 
                lives. Today, I specialize in full-stack development, creating seamless 
                experiences from frontend to backend.
              </p>
              <p>
                I have hands-on experience with modern technologies including React, Node.js, 
                FastAPI, Flutter, and cloud platforms like AWS. I'm particularly interested 
                in AI/ML applications, having worked on projects like AI-based deepfake detection.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing 
                to open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Problem Solver", "Team Player", "Quick Learner", "Detail Oriented"].map(
                (trait, index) => (
                  <motion.span
                    key={trait}
                    className="px-4 py-2 glass rounded-full text-sm font-medium"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    {trait}
                  </motion.span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
