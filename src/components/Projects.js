import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Code,
  Database,
  Smartphone,
  Globe,
  Zap,
  Users,
  Star,
  ArrowRight,
} from "lucide-react";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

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

  const projects = [
    {
      title: "BlogSpot",
      description:
        "A comprehensive blogging website with full CRUD operations, built with React and Tailwind CSS, deployed on Vercel. Features include creating, reading, updating, and deleting blog posts with a modern, responsive interface.",
      image: "📝",
      color: "from-blue-500 to-cyan-500",
      technologies: ["React", "Tailwind CSS", "Vercel", "JavaScript"],
      features: [
        "Full CRUD operations for blog posts",
        "Modern responsive design with Tailwind CSS",
        "Context API for state management",
        "Deployed on Vercel for fast performance",
        "User-friendly interface for content management",
      ],
      liveUrl: "https://blog-spot-sigma.vercel.app",
      githubUrl: "https://github.com/Yuvraj-021/BlogSpot",
      status: "Live",
      category: "Web Development",
    },
    {
      title: "Chatbuddy",
      description:
        "An AI-powered chat application developed using Gemini APIs, featuring real-time conversations and intelligent responses. Built with React and Tailwind CSS, deployed on Vercel for seamless user experience.",
      image: "🤖",
      color: "from-purple-500 to-indigo-500",
      technologies: ["React", "Tailwind CSS", "Gemini API", "Vercel"],
      features: [
        "Real-time AI conversations using Gemini API",
        "Modern chat interface with Tailwind CSS",
        "Seamless API integration",
        "Responsive design for all devices",
        "Intelligent response handling",
      ],
      liveUrl: "https://gemini-clone-mu.vercel.app",
      githubUrl: "https://github.com/Yuvraj-021/Gemini-Clone",
      status: "Live",
      category: "Web Development",
    },
    {
      title: "Minimeals",
      description:
        "A comprehensive food ordering Android application built with Java and Firebase. Features restaurant listings, menu browsing, order management, and real-time updates for a complete food delivery experience.",
      image: "🍽️",
      color: "from-orange-500 to-red-500",
      technologies: ["Java", "Android", "Firebase", "Mobile Development"],
      features: [
        "Restaurant discovery and menu browsing",
        "Order tracking and management system",
        "Firebase integration for real-time data",
        "User authentication and profiles",
        "Order history and favorites",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/Yuvraj-021/Minimeals",
      status: "Completed",
      category: "Mobile Development",
    },
    {
      title: "Car Pooling App",
      description:
        "An innovative ride-sharing Android application built with Java and Firebase, connecting commuters for efficient and eco-friendly transportation. Features real-time matching, route optimization, and cost sharing.",
      image: "🚗",
      color: "from-green-500 to-emerald-500",
      technologies: ["Java", "Android", "Firebase", "Ride Sharing"],
      features: [
        "Real-time ride matching algorithm",
        "Firebase integration for live updates",
        "Route optimization and navigation",
        "Cost calculation and splitting",
        "User profile and rating system",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/Yuvraj-021/Car-Pooling-App",
      status: "Completed",
      category: "Mobile Development",
    },
    {
      title: "Emotion-Based Music Recommendation",
      description:
        "An intelligent music recommendation system using Spotify API that suggests songs based on user emotions and mood analysis.",
      image: "🎵",
      color: "from-pink-500 to-purple-500",
      technologies: [
        "CSS",
        "Spotify API",
        "Music Analysis",
        "Recommendation Engine",
      ],
      features: [
        "Emotion detection and analysis",
        "Spotify API integration",
        "Personalized music recommendations",
        "Mood-based playlist generation",
        "User preference learning",
      ],
      liveUrl: "#",
      githubUrl:
        "https://github.com/Yuvraj-021/Emotion-Based-Music-Recommendation-System-Using-Spotify-Api",
      status: "Completed",
      category: "Web Development",
    },
    {
      title: "Phishing Website Detection",
      description:
        "A machine learning-powered browser extension that identifies and warns users about potentially malicious websites in real-time.",
      image: "🛡️",
      color: "from-red-500 to-orange-500",
      technologies: [
        "Jupyter Notebook",
        "Machine Learning",
        "Browser Extension",
        "Security",
      ],
      features: [
        "Real-time website analysis",
        "Machine learning model integration",
        "Browser extension functionality",
        "Threat detection algorithms",
        "User safety warnings",
      ],
      liveUrl: "#",
      githubUrl:
        "https://github.com/Yuvraj-021/Phishing-Website-Detection-Extension",
      status: "Completed",
      category: "Machine Learning",
    },
  ];

  const categories = [
    "All",
    "Web Development",
    "Mobile Development",
    "Machine Learning",
  ];

  // Filter projects based on selected category
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  // Debug log to check project count
  console.log(`Selected category: ${selectedCategory}, Projects count: ${filteredProjects.length}`);

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-slate-50 to-blue-50"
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
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Showcasing my diverse portfolio of web applications, mobile apps,
            and enterprise solutions
          </motion.p>
        </motion.div>

        {/* Project Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                category === selectedCategory
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 hover:scale-105"
            >
              {/* Project Header */}
              <div
                className={`h-48 bg-gradient-to-br ${project.color} p-6 flex items-center justify-center relative overflow-hidden`}
              >
                <div className="text-6xl mb-4">{project.image}</div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      project.status === "Live"
                        ? "bg-green-100 text-green-800"
                        : project.status === "Enterprise"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {project.title}
                  </h3>
                  <div className="flex space-x-2">
                    {project.liveUrl !== "#" && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </motion.a>
                    )}
                    {project.githubUrl !== "#" && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <Github size={16} />
                      </motion.a>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 mb-4 text-lg">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Star className="text-yellow-500" size={20} />
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features
                      .slice(0, 3)
                      .map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start gap-2 text-gray-600"
                        >
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    {project.features.length > 3 && (
                      <li className="text-blue-600 font-medium">
                        +{project.features.length - 3} more features
                      </li>
                    )}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Code className="text-blue-500" size={20} />
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Category */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </motion.button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mt-16"
        >
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white"
          >
            <h3 className="text-3xl font-bold mb-4">
              Interested in Working Together?
            </h3>
            <p className="text-xl mb-6 opacity-90">
              I'm always excited to take on new projects and challenges. Let's
              discuss your next idea!
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start a Project
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
