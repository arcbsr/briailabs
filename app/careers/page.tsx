'use client'

import { motion } from 'framer-motion'
import { Mail, Users, MapPin, Clock, ArrowRight, Code, Smartphone, Brain, Shield } from 'lucide-react'

export default function CareersPage() {
  const openPositions = [
    {
      title: 'Senior React Developer',
      type: 'Full-time',
      location: 'London, UK / Remote',
      experience: '3+ years',
      description: 'Join our frontend team to build cutting-edge web applications using React, TypeScript, and modern development practices.',
      requirements: ['3+ years React experience', 'TypeScript proficiency', 'Modern CSS frameworks', 'API integration experience'],
      icon: Code
    },
    {
      title: 'Flutter Mobile Developer',
      type: 'Full-time',
      location: 'London, UK / Remote',
      experience: '2+ years',
      description: 'Develop cross-platform mobile applications using Flutter and Dart. Work on iOS and Android projects.',
      requirements: ['2+ years Flutter experience', 'Dart programming', 'Mobile UI/UX design', 'State management'],
      icon: Smartphone
    },
    {
      title: 'Python Backend Developer',
      type: 'Full-time',
      location: 'London, UK / Remote',
      experience: '3+ years',
      description: 'Build scalable backend systems using Python, Django/FastAPI, and cloud technologies.',
      requirements: ['3+ years Python experience', 'Django/FastAPI knowledge', 'Database design', 'Cloud platforms (AWS/Azure)'],
      icon: Code
    },
    {
      title: 'AI/ML Engineer',
      type: 'Full-time',
      location: 'London, UK / Remote',
      experience: '2+ years',
      description: 'Develop AI and machine learning solutions for automation and data analysis projects.',
      requirements: ['2+ years ML experience', 'Python/TensorFlow/PyTorch', 'Data analysis skills', 'Cloud ML platforms'],
      icon: Brain
    },
    {
      title: 'DevOps Engineer',
      type: 'Full-time',
      location: 'London, UK / Remote',
      experience: '3+ years',
      description: 'Manage infrastructure, CI/CD pipelines, and ensure system reliability and security.',
      requirements: ['3+ years DevOps experience', 'Docker/Kubernetes', 'CI/CD pipelines', 'Cloud infrastructure'],
      icon: Shield
    },
    {
      title: 'Full Stack Developer',
      type: 'Full-time',
      location: 'London, UK / Remote',
      experience: '3+ years',
      description: 'Work across the entire stack, from frontend React applications to backend APIs and databases.',
      requirements: ['3+ years full-stack experience', 'React/Node.js', 'Database management', 'API development'],
      icon: Code
    }
  ]

  const benefits = [
    {
      title: 'Competitive Salary',
      description: 'Market-leading compensation packages'
    },
    {
      title: 'Flexible Working',
      description: 'Remote work options and flexible hours'
    },
    {
      title: 'Learning & Development',
      description: 'Budget for courses, conferences, and certifications'
    },
    {
      title: 'Health & Wellness',
      description: 'Private healthcare and wellness programs'
    },
    {
      title: 'Modern Tech Stack',
      description: 'Work with cutting-edge technologies'
    },
    {
      title: 'Career Growth',
      description: 'Clear progression paths and mentorship'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-blue-600 section-padding">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Join Our <span className="text-orange-200">Team</span>
            </h1>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto mb-8">
              Be part of London&apos;s most innovative software development company. 
              Work on exciting projects and grow your career with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:job@britailabs.co.uk"
                className="bg-white text-orange-600 hover:bg-orange-50 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center"
              >
                <Mail className="mr-2" size={20} />
                Send Your CV
              </a>
              <a 
                href="#positions"
                className="border-2 border-white text-white hover:bg-white hover:text-orange-600 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center"
              >
                View Open Positions
                <ArrowRight className="ml-2" size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-orange-500">Britailabs?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re not just another software company. We&apos;re a team of passionate developers 
              who love what we do and are committed to excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-orange-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="section-padding bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Open <span className="text-blue-600">Positions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our current openings and find the perfect role for your career.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {openPositions.map((position, index) => {
              const Icon = position.icon
              return (
                <motion.div
                  key={position.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{position.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <Clock className="mr-1" size={16} />
                          {position.type}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="mr-1" size={16} />
                          {position.location}
                        </div>
                        <div className="flex items-center">
                          <Users className="mr-1" size={16} />
                          {position.experience}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{position.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Requirements:</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((requirement, reqIndex) => (
                        <li key={reqIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-600">{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`mailto:job@britailabs.co.uk?subject=Application for ${position.title}&body=Hi,%0D%0A%0D%0AI am interested in applying for the ${position.title} position.%0D%0A%0D%0APlease find my CV attached.%0D%0A%0D%0AThank you for your consideration.%0D%0A%0D%0ABest regards`}
                    className="btn-primary inline-flex items-center w-full justify-center"
                  >
                    Apply Now
                    <ArrowRight className="ml-2" size={20} />
                  </a>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Application <span className="text-orange-500">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our hiring process is designed to be transparent and efficient.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Apply', description: 'Send your CV and cover letter to job@britailabs.co.uk' },
              { step: '2', title: 'Review', description: 'Our team will review your application within 48 hours' },
              { step: '3', title: 'Interview', description: 'Technical and cultural fit interviews with our team' },
              { step: '4', title: 'Decision', description: 'We\'ll make a decision and get back to you promptly' }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{process.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-orange-500 section-padding">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Don&apos;t see a position that fits? We&apos;re always looking for talented individuals. 
              Send us your CV and let&apos;s start a conversation.
            </p>
            <a 
              href="mailto:job@britailabs.co.uk"
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 inline-flex items-center"
            >
              <Mail className="mr-2" size={20} />
              Send Your CV
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
