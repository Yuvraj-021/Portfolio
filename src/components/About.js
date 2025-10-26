import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Clock,
  Users,
  Code,
  Award,
  TrendingUp,
  CheckCircle,
  MapPin,
  Calendar,
} from "lucide-react";

const About = () => {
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

  const freelancingFeatures = [
    {
      icon: Globe,
      title: "Remote Ready",
      description:
        "Fully equipped for remote collaboration with clients worldwide",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clock,
      title: "Timezone Flexible",
      description:
        "Willing to work in your timezone for seamless collaboration",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Users,
      title: "Client Focused",
      description: "Dedicated to understanding your business needs and goals",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Code,
      title: "Full Stack Expertise",
      description: "End-to-end development from frontend to backend solutions",
      color: "from-orange-500 to-red-500",
    },
  ];

  const achievements = [
    "Star Performance Award Q2 at HSBC",
    "Smart India Hackathon 2022 Winner",
    "Rank 391 out of 65,000+ students",
    "9.34 CGPA in Information Technology",
  ];

  return (
    <section
      id="about"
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
            About Me
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Passionate Full Stack Developer with a strong foundation in both
            corporate and freelance environments. Currently working at HSBC
            while actively seeking freelance opportunities to balance
            professional growth.
          </motion.p>
        </motion.div>

        {/* Freelancing Availability */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              🚀 Open for Freelance Opportunities
            </h3>
            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-6 max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={24} />
                  <span className="text-lg font-semibold text-gray-800">
                    Available for Remote Work
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-blue-600" size={24} />
                  <span className="text-lg font-semibold text-gray-800">
                    Timezone Flexible
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="text-purple-600" size={24} />
                  <span className="text-lg font-semibold text-gray-800">
                    Part-time & Full-time
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {freelancingFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4`}
                >
                  <feature.icon className="text-white" size={24} />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Professional Balance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          {/* <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Corporate & Freelance Balance
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    <Users className="text-white" size={24} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    Corporate Experience
                  </h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Currently working as a Software Engineer at HSBC, gaining
                  valuable experience in enterprise-level development, DevOps
                  practices, and large-scale system architecture.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Enterprise-level development
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    DevOps & automation expertise
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Team collaboration & leadership
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    Freelance Goals
                  </h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Seeking freelance opportunities to diversify my experience,
                  work with diverse clients, and contribute to innovative
                  projects while maintaining my corporate role.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Diverse project exposure
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Client relationship building
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={16} />
                    Flexible work arrangements
                  </li>
                </ul>
              </div>
            </div>
          </motion.div> */}
        </motion.div>

        {/* Achievements */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Key Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Award className="text-yellow-500 mx-auto mb-3" size={32} />
                  <p className="text-gray-800 font-medium text-center">
                    {achievement}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
