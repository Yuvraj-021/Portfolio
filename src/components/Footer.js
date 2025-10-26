import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Code } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Yuvraj Deshmukh
              </span>
            </h3>
            <p className="text-gray-300 mb-6">
              Full Stack Developer | Open for Remote Opportunities
            </p>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-8">
              <motion.a
                href="https://github.com/yuvrajashokdeshmukh"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/yuvrajashokdeshmukh"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                href="mailto:yuvrajashokdeshmukh@gmail.com"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <Mail size={24} />
              </motion.a>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <a
                href="#home"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                About
              </a>
              <a
                href="#experience"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Projects
              </a>
              <a
                href="#skills"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Skills
              </a>
              <a
                href="#contact"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center gap-2 text-gray-400 mb-4 md:mb-0">
                <Code size={16} />
                <span>Built with React, Framer Motion & Tailwind CSS</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span>© {currentYear} Made with</span>
                <Heart className="text-red-500" size={16} />
                <span>by Yuvraj Deshmukh</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
