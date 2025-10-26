import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  MapPin,
  TrendingUp,
  Code,
  Database,
  Shield,
  Zap,
  Users,
  Award,
  ExternalLink,
} from "lucide-react";

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const experiences = [
    {
      company: "HSBC",
      position: "Software Engineer",
      duration: "August 2023 - Present",
      location: "Pune, India",
      type: "Full Stack Developer Onsite",
      logo: "🏦",
      color: "from-red-500 to-red-700",
      projects: [
        {
          title: "DevOps Web Application",
          description:
            "Developed front-end for HSBC's DevOps web app, designing a responsive UI and integrating RESTful APIs",
          achievements: [
            "30% reduction in system costs by replacing Power BI with custom dashboard",
            "30% reduction in API calls through Redux Toolkit (RTK) state management",
            "15% performance improvement using lazy loading techniques",
            "30% reduction in backend response time with Spring Boot APIs",
          ],
          technologies: [
            "React.js",
            "Redux Toolkit",
            "Spring Boot",
            "RESTful APIs",
            "Postman",
          ],
        },
        {
          title: "GCP Service Account Key Rotation System",
          description:
            "Built Java-based automation system for GCP service account key rotation",
          achievements: [
            "80% reduction in operational time",
            "Enhanced security and compliance",
            "90% code coverage with Mockito unit tests",
            "Applied Chain of Responsibility design pattern",
          ],
          technologies: [
            "Java",
            "GCP",
            "Mockito",
            "Design Patterns",
            "Automation",
          ],
        },
      ],
    },
    {
      company: "Nosh",
      position: "Android Development Intern",
      duration: "March 2023 - June 2023",
      location: "Remote",
      type: "Android Developer Remote",
      logo: "📱",
      color: "from-green-500 to-green-700",
      projects: [
        {
          title: "Nosh Android App",
          description:
            "Led end-to-end development and deployment of Nosh's Android app",
          achievements: [
            "40% improvement in app performance",
            "Full technical ownership and documentation",
            "Accelerated team onboarding process",
          ],
          technologies: ["Android", "Kotlin", "MVVM", "Mobile Development"],
        },
      ],
    },
    {
      company: "Persistent Systems",
      position: "Summer Intern",
      duration: "June 2022 - August 2022",
      location: "Pune, India",
      type: "Android Developer Remote",
      logo: "🏢",
      color: "from-blue-500 to-blue-700",
      projects: [
        {
          title: "Office Seating Management System",
          description:
            "Resolved critical office seating challenges for 5000+ employees",
          achievements: [
            "Improved space utilization and workforce efficiency",
            "MVVM-based application architecture",
            "Scalable solution for large workforce",
          ],
          technologies: ["Android", "MVVM", "Kotlin", "Enterprise Solutions"],
        },
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-gray-900 to-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Work Experience
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Building innovative solutions across corporate and startup
            environments
          </motion.p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, expIndex) => (
            <motion.div
              key={exp.company}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
            >
              {/* Company Header */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8"
              >
                <div className="flex items-center mb-4 md:mb-0">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${exp.color} rounded-2xl flex items-center justify-center mr-6 text-2xl`}
                  >
                    {exp.logo}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {exp.company}
                    </h3>
                    <p className="text-xl text-blue-400 font-semibold">
                      {exp.position}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-gray-300">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 size={16} />
                        <span>{exp.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Projects */}
              <div className="space-y-8">
                {exp.projects.map((project, projectIndex) => (
                  <motion.div
                    key={projectIndex}
                    variants={itemVariants}
                    className="bg-white/5 rounded-2xl p-6 border border-white/10"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-2xl font-bold text-white mb-2">
                        {project.title}
                      </h4>
                      <div className="flex items-center gap-2 text-blue-400">
                        <ExternalLink size={16} />
                        <span className="text-sm">View Details</span>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-6 text-lg">
                      {project.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h5 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <Award className="text-yellow-400" size={20} />
                        Key Achievements
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {project.achievements.map((achievement, achIndex) => (
                          <div
                            key={achIndex}
                            className="flex items-start gap-3"
                          >
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-300">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h5 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <Code className="text-blue-400" size={20} />
                        Technologies Used
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <motion.div
            variants={itemVariants}
            className="text-center bg-white/5 rounded-2xl p-6 border border-white/10"
          >
            <TrendingUp className="text-green-400 mx-auto mb-3" size={32} />
            <div className="text-3xl font-bold text-white mb-2">30%</div>
            <div className="text-gray-300">Average Performance Improvement</div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center bg-white/5 rounded-2xl p-6 border border-white/10"
          >
            <Users className="text-blue-400 mx-auto mb-3" size={32} />
            <div className="text-3xl font-bold text-white mb-2">5000+</div>
            <div className="text-gray-300">Users Impacted</div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center bg-white/5 rounded-2xl p-6 border border-white/10"
          >
            <Shield className="text-purple-400 mx-auto mb-3" size={32} />
            <div className="text-3xl font-bold text-white mb-2">90%</div>
            <div className="text-gray-300">Code Coverage</div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center bg-white/5 rounded-2xl p-6 border border-white/10"
          >
            <Zap className="text-yellow-400 mx-auto mb-3" size={32} />
            <div className="text-3xl font-bold text-white mb-2">80%</div>
            <div className="text-gray-300">Time Reduction</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
