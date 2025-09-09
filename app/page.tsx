'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Code, Smartphone, Database, Shield, Brain, Server } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const frontendServices = [
    { name: 'React', icon: Code },
    { name: 'Laravel', icon: Code },
    { name: 'Flutter', icon: Smartphone },
    { name: 'Android', icon: Smartphone },
    { name: 'iOS', icon: Smartphone },
  ]

  const backendServices = [
    { name: 'Python', icon: Server },
    { name: 'Java', icon: Server },
    { name: 'Node.js', icon: Server },
    { name: 'PHP', icon: Server },
  ]

  const additionalServices = [
    { name: 'AI Automation', icon: Brain },
    { name: 'Machine Learning', icon: Brain },
    { name: 'Databases', icon: Database },
    { name: 'Security', icon: Shield },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-orange-50 section-padding overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-orange-500/5"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-400/5 to-orange-400/5 rounded-full blur-2xl"></div>
        </div>
        <div className="container-max relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left max-w-5xl"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-6xl md:text-8xl font-bold text-gray-900 mb-6 leading-tight"
            >
              <span className="text-gray-700">Brit</span>
              <span className="text-orange-500">AI</span>
              <span className="text-gray-700">Labs</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-2xl md:text-3xl text-gray-600 mb-8 font-medium"
            >
              Innovating Tomorrow with AI-Driven Digital Solutions
            </motion.p>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-700 mb-12 max-w-4xl leading-relaxed"
            >
              We specialize in creating cutting-edge software solutions using the latest technologies. 
              From frontend development to AI automation, we deliver excellence in every project.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link href="/contact" className="btn-primary inline-flex items-center">
                Get Started
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="/careers" className="btn-secondary inline-flex items-center">
                Join Our Team
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left mb-20"
          >
            <div className="mb-12">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Our <span className="text-blue-600">Expertise</span>
              </h2>
              <div className="max-w-5xl">
                <p className="text-xl text-gray-600 leading-relaxed mb-6">
                  We leverage cutting-edge technologies to build robust, scalable, and innovative software solutions that drive business growth and digital transformation.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Custom software development tailored to your business needs</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>AI-powered solutions for automation and intelligent decision making</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>Cloud-native applications with enterprise-grade security</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Development Process */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-8 max-w-7xl"
            >
              <div className="text-left mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Our Development Process</h3>
                <p className="text-gray-600 text-lg">A systematic approach to delivering exceptional software solutions</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Step 1: Discovery */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200/50 hover:border-blue-300/50"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">1</span>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">Discovery & Analysis</h4>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>In-depth requirement gathering and stakeholder interviews</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Business goal analysis and success metrics definition</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Technical feasibility assessment and risk analysis</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Competitor analysis and market research</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Step 2: Planning */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200/50 hover:border-blue-300/50"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">2</span>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">Planning & Architecture</h4>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>System architecture design and technology stack selection</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Detailed project roadmap with milestones and deliverables</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Resource allocation and team structure planning</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Security, scalability, and performance considerations</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Step 3: Development */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200/50 hover:border-blue-300/50"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">3</span>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">Development & Testing</h4>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Agile development methodology with 2-week sprints</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Regular progress updates and client feedback integration</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Comprehensive testing including unit, integration, and user testing</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Code quality assurance and performance optimization</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Step 4: Deployment */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200/50 hover:border-blue-300/50"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">4</span>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900">Deployment & Support</h4>
                  </div>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Staging environment testing and production deployment</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>User training and documentation delivery</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>24/7 monitoring and maintenance support</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>Continuous improvement and feature enhancements</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Frontend Services */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-left">Frontend Development</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {frontendServices.map((service, index) => {
                const Icon = service.icon
                const descriptions = {
                  'React': 'Modern JavaScript library for building interactive user interfaces with component-based architecture, virtual DOM, and extensive ecosystem.',
                  'Laravel': 'Powerful PHP framework for web artisans, featuring elegant syntax, robust ORM, built-in authentication, and rapid development capabilities.',
                  'Flutter': 'Google\'s UI toolkit for building natively compiled applications for mobile, web, and desktop from a single codebase.',
                  'Android': 'Native Android development using Java/Kotlin, Material Design principles, and Google Play Store optimization.',
                  'iOS': 'Native iOS development using Swift/Objective-C, following Apple\'s Human Interface Guidelines and App Store best practices.'
                }
                return (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 border border-blue-200/50 hover:border-blue-300/70"
                  >
                    <div className="flex items-center mb-4">
                      <Icon className="mr-3 text-blue-600" size={32} />
                      <h4 className="font-semibold text-gray-900 text-lg">{service.name}</h4>
                    </div>
                    <p className="text-gray-600 text-sm text-left leading-relaxed">
                      {descriptions[service.name as keyof typeof descriptions]}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Backend Services */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-left">Backend Development</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {backendServices.map((service, index) => {
                const Icon = service.icon
                const descriptions = {
                  'Python': 'Versatile programming language ideal for web development, data science, AI/ML, and automation with frameworks like Django, FastAPI, and Flask.',
                  'Java': 'Enterprise-grade programming language for building scalable, secure applications with Spring Boot, microservices architecture, and cloud integration.',
                  'Node.js': 'JavaScript runtime for server-side development, enabling full-stack JavaScript applications with Express.js, real-time features, and npm ecosystem.',
                  'PHP': 'Server-side scripting language powering dynamic websites and web applications with Laravel, Symfony, and WordPress development expertise.'
                }
                return (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 border border-orange-200/50 hover:border-orange-300/70"
                  >
                    <div className="flex items-center mb-4">
                      <Icon className="mr-3 text-orange-600" size={32} />
                      <h4 className="font-semibold text-gray-900 text-lg">{service.name}</h4>
                    </div>
                    <p className="text-gray-600 text-sm text-left leading-relaxed">
                      {descriptions[service.name as keyof typeof descriptions]}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Additional Services */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-left">Advanced Solutions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalServices.map((service, index) => {
                const Icon = service.icon
                const descriptions = {
                  'AI Automation': 'Intelligent automation solutions using machine learning, natural language processing, and robotic process automation to streamline business operations.',
                  'Machine Learning': 'Custom ML models and algorithms for predictive analytics, data mining, pattern recognition, and intelligent decision-making systems.',
                  'Databases': 'Database design, optimization, and management including SQL, NoSQL, data warehousing, and cloud database solutions for scalable applications.',
                  'Security': 'Comprehensive security solutions including penetration testing, vulnerability assessment, data encryption, and compliance with industry standards.'
                }
                return (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200/50 hover:border-gray-300/70"
                  >
                    <div className="flex items-center mb-4">
                      <Icon className="mr-3 text-gray-600" size={32} />
                      <h4 className="font-semibold text-gray-900 text-lg">{service.name}</h4>
                    </div>
                    <p className="text-gray-600 text-sm text-left leading-relaxed">
                      {descriptions[service.name as keyof typeof descriptions]}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-orange-500 section-padding overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/20 to-orange-600/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-20 w-64 h-64 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-white/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="container-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl text-left"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl leading-relaxed">
              Let&apos;s discuss your project and turn your ideas into reality with our expert development team.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Link href="/contact" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-200 inline-flex items-center shadow-lg hover:shadow-xl">
                Start Your Project
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
