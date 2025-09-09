'use client'

import { Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-10 h-10">
                <img 
                  src="/logo.png" 
                  alt="BritAILabs Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-xl font-bold">
                <span className="text-gray-300">Brit</span>
                <span className="text-orange-500">AI</span>
                <span className="text-gray-300">Labs</span>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Leading software development company in London, specializing in modern technologies and innovative solutions.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400" />
                <a href="mailto:contact@britailabs.co.uk" className="text-gray-300 hover:text-white transition-colors">
                  contact@britailabs.co.uk
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400" />
                <a href="mailto:job@britailabs.co.uk" className="text-gray-300 hover:text-white transition-colors">
                  job@britailabs.co.uk
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-blue-400" />
                <span className="text-gray-300">London, UK</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
              <div>React</div>
              <div>Laravel</div>
              <div>Flutter</div>
              <div>Android</div>
              <div>iOS</div>
              <div>Python</div>
              <div>Java</div>
              <div>Node.js</div>
              <div>PHP</div>
              <div>AI/ML</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Britailabs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
