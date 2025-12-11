import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "BSc. (Hons) in Computing and Information Systems",
    institution: "Sabaragamuwa University of Sri Lanka",
    period: "2023 - Present",
    description:
      "Currently pursuing a degree in Computing and Information Systems. Focused on software engineering, web development, and AI technologies.",
    achievements: [
      "Maintaining strong academic performance",
      "Active participant in tech clubs and hackathons",
      "Working on AI-based research projects",
    ],
    icon: GraduationCap,
  },
  {
    degree: "G.C.E Advanced Level - Physical Sciences",
    institution: "Secondary Education",
    period: "2019-2021",
    description:
      "Completed Advanced Level education with a focus on Physical Sciences, building a strong foundation in mathematics and analytical thinking.",
    achievements: [
      "Strong foundation in mathematics and physics",
      "Developed analytical problem-solving skills",
    ],
    icon: Award,
  },
];

const certifications = [
  "Introduction to Cloud Computing - Simplilearn",
  "Introduction to DevOps Tools - Simplilearn",
  "What is DevOps? - Simplilearn",
  "Practical AI-Core concepts and Applications-elearning.lk",
  "Python for Beginners-University of Moratuwa",
];

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 md:py-32 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic journey and certifications
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent" />

            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-0 w-8 h-8 rounded-full gradient-bg flex items-center justify-center glow">
                  <item.icon className="w-4 h-4 text-white" />
                </div>

                <div className="glass rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                  <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
                    <Calendar className="w-4 h-4" />
                    {item.period}
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{item.degree}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {item.institution}
                  </p>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <ul className="space-y-2">
                    {item.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-semibold mb-6">
            Courses & <span className="gradient-text">Certifications</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                className="px-6 py-3 glass rounded-full text-sm font-medium"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
