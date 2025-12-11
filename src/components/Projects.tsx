import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink, Star, Brain, ShoppingCart, FileText, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "AI-Based Audio Deepfake Detection",
    description:
      "Developed an AI-based web application to detect AI-generated deepfake audio with more than 80% accuracy. Features include spectrogram analysis and real-time detection capabilities for combating audio misinformation.",
    image: "/placeholder.svg",
    tags: ["Python", "TensorFlow", "FastAPI", "React", "Firebase"],
    github: "https://github.com/naveensanjula975/VocalGuard",
    demo: "#",
    featured: true,
    category: "AI",
    icon: Brain,
  },
  {
    id: 2,
    title: "Note-Taking Application",
    description:
      "Full-stack note management application with rich text editing, categories, and cloud sync. Built with React frontend and Node.js backend with MongoDB database.",
    image: "/noteApp.png",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/Menuka7865/Note-taking-app-new",
    demo: "#",
    featured: false,
    category: "Web",
    icon: FileText,
  },
  {
    id: 3,
    title: "Expense Tracker",
    description:
      "Personal finance management app with budget tracking, expense categorization, and visual analytics. Features include monthly reports and spending insights.",
    image: "/expense.png",
    tags: ["React", "Firebase", "Chart.js", "Tailwind"],
    github: "https://github.com/Menuka7865/expense-tracker",
    demo: "#",
    featured: false,
    category: "Web",
    icon: Wallet,
  },
  {
    id: 4,
    title: "German Cosmetics E-Commerce",
    description:
      "Modern e-commerce platform for German cosmetics products featuring product catalog, shopping cart, and secure checkout process with payment integration.",
    image: "/german.png",
    tags: ["Next.js", "PHP", "MySQL", "TailwindCSS"],
    github: "https://github.com/Menuka7865/German-cosmetics-frontend",
    demo: "#",
    featured: false,
    category: "Web",
    icon: ShoppingCart,
  },
  {
    id: 5,
    title: "ChatBot-Gemini API",
    description:
      "A smart conversational assistant built with LangChain and Gemini API to deliver context-aware, real-time responses through advanced language understanding and seamless AI integration",
    image: "/chatbot.png",
    tags: ["Python", "Gemini API"],
    github: "https://github.com/Menuka7865/chatbot-langchain-python",
    demo: "#",
    featured: false,
    category: "AI",
    icon: Brain,
  },
];

const filters = ["All", "Web", "AI"];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            A selection of projects I've worked on
          </p>

          {/* Filters */}
          <div className="flex justify-center gap-2 flex-wrap">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className={
                  activeFilter === filter
                    ? "gradient-bg text-white"
                    : "hover:bg-primary/10"
                }
              >
                {filter}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Featured Project */}
        {featuredProject && activeFilter !== "Web" && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <div className="glass rounded-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative aspect-video lg:aspect-auto bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <featuredProject.icon className="w-24 h-24 text-primary opacity-50" />
                   <img src="/deepFake.png" alt="" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 glass rounded-full">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">Featured</span>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-4">
                    {featuredProject.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {featuredProject.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/10 rounded-full text-xs font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <Button asChild className="gradient-bg text-white">
                      <a
                        href={featuredProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        View Code
                      </a>
                    </Button>
                    {/* <Button variant="outline" asChild>
                      <a
                        href={featuredProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button> */}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden h-full flex flex-col hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                  {/* <project.icon className="w-16 h-16 text-primary/50 group-hover:text-primary transition-colors" /> */}
                  <img src={project.image} alt="" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-secondary rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    {/* <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a> */}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
