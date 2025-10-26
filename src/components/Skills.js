import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Database,
  Smartphone,
  Globe,
  Zap,
  Shield,
  GitBranch,
  Palette,
  Server,
  Cloud,
  Cpu,
  Layers,
} from "lucide-react";

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Java", level: 95, experience: "3+ years" },
        { name: "JavaScript", level: 90, experience: "3+ years" },
        { name: "Python", level: 85, experience: "2+ years" },
        { name: "C++", level: 80, experience: "2+ years" },
        { name: "Kotlin", level: 85, experience: "2+ years" },
        { name: "PHP", level: 75, experience: "1+ years" },
      ],
    },
    {
      title: "Frontend Development",
      icon: Palette,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "React.js", level: 95, experience: "3+ years" },
        { name: "Redux Toolkit", level: 90, experience: "2+ years" },
        { name: "Context API", level: 85, experience: "2+ years" },
        { name: "Tailwind CSS", level: 90, experience: "2+ years" },
        { name: "Bootstrap", level: 85, experience: "2+ years" },
        { name: "Ant Design", level: 80, experience: "1+ years" },
        { name: "Material-UI", level: 80, experience: "1+ years" },
      ],
    },
    {
      title: "Backend Development",
      icon: Server,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Spring Boot", level: 90, experience: "2+ years" },
        { name: "Hibernate", level: 85, experience: "2+ years" },
        { name: "MyBatis", level: 80, experience: "1+ years" },
        { name: "RESTful APIs", level: 95, experience: "3+ years" },
        { name: "Microservices", level: 75, experience: "1+ years" },
      ],
    },
    {
      title: "Database Technologies",
      icon: Database,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "MySQL", level: 90, experience: "3+ years" },
        { name: "PostgreSQL", level: 85, experience: "2+ years" },
        { name: "Firebase", level: 80, experience: "2+ years" },
        { name: "MongoDB", level: 75, experience: "1+ years" },
      ],
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      color: "from-indigo-500 to-purple-500",
      skills: [
        { name: "Android", level: 90, experience: "2+ years" },
        { name: "Kotlin", level: 85, experience: "2+ years" },
        { name: "MVVM", level: 90, experience: "2+ years" },
        { name: "Material Design", level: 80, experience: "2+ years" },
      ],
    },
    {
      title: "DevOps & Tools",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      skills: [
        { name: "Git", level: 95, experience: "3+ years" },
        { name: "Docker", level: 80, experience: "1+ years" },
        { name: "Jira", level: 85, experience: "2+ years" },
        { name: "Postman", level: 90, experience: "2+ years" },
        { name: "SonarQube", level: 75, experience: "1+ years" },
        { name: "Figma", level: 80, experience: "1+ years" },
      ],
    },
  ];

  const achievements = [
    {
      title: "Performance Optimization",
      description:
        "Achieved 30% average performance improvement across projects",
      icon: Zap,
      color: "text-yellow-500",
    },
    {
      title: "Code Quality",
      description: "Maintained 90%+ code coverage with comprehensive testing",
      icon: Shield,
      color: "text-green-500",
    },
    {
      title: "Team Collaboration",
      description: "Led development teams and mentored junior developers",
      icon: Layers,
      color: "text-blue-500",
    },
    {
      title: "Innovation",
      description: "Implemented cutting-edge technologies and best practices",
      icon: Cloud,
      color: "text-purple-500",
    },
  ];

  return (
    <section
      id="skills"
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
            Technical Skills
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Comprehensive expertise across full-stack development, mobile
            applications, and enterprise solutions
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mr-4`}
                >
                  <category.icon className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-medium">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-sm">
                          {skill.experience}
                        </span>
                        <span className="text-blue-400 font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-6">
              Key Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center hover:border-white/20 transition-all duration-300"
                >
                  <achievement.icon
                    className={`mx-auto mb-4 ${achievement.color}`}
                    size={32}
                  />
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Technology Stack Overview */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl p-8 border border-white/10"
        >
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Technology Stack Overview
            </h3>
            <p className="text-gray-300 text-lg">
              Proficient in modern development practices and cutting-edge
              technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "React.js", icon: "⚛️", level: "Expert" },
              { name: "Java", icon: "☕", level: "Expert" },
              { name: "Spring Boot", icon: "🍃", level: "Advanced" },
              { name: "Android", icon: "🤖", level: "Advanced" },
              { name: "MySQL", icon: "🗄️", level: "Expert" },
              { name: "Git", icon: "📦", level: "Expert" },
              { name: "Docker", icon: "🐳", level: "Intermediate" },
              { name: "AWS", icon: "☁️", level: "Intermediate" },
              { name: "Kotlin", icon: "🔧", level: "Advanced" },
              { name: "Redux", icon: "🔄", level: "Advanced" },
              { name: "PostgreSQL", icon: "🐘", level: "Advanced" },
              { name: "Figma", icon: "🎨", level: "Intermediate" },
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{tech.icon}</div>
                <h4 className="text-white font-semibold mb-1">{tech.name}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    tech.level === "Expert"
                      ? "bg-green-500/20 text-green-400"
                      : tech.level === "Advanced"
                      ? "bg-blue-500/20 text-blue-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {tech.level}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning & Growth */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mt-16"
        >
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-3xl p-8 border border-white/10"
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-300 text-lg mb-6">
              Always exploring new technologies and staying updated with
              industry trends
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "AI/ML",
                "Cloud Computing",
                "Microservices",
                "Blockchain",
                "IoT",
                "DevOps",
              ].map((topic, index) => (
                <span
                  key={topic}
                  className="bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20"
                >
                  {topic}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
