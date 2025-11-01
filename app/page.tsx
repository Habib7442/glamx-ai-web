'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F8F7FF] to-[#FFF4F6]">
      {/* Header */}
      <header className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="GlamX AI Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              GlamX AI
            </span>
          </div>
          <Link 
            href="/waitlist" 
            className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white font-semibold py-2 px-6 rounded-lg shadow-lg hover:from-[#9D72F0] hover:to-[#F06FBA] transition-all transform hover:scale-[1.02]"
          >
            Join Waitlist
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent mb-6">
            AI Vision Pro Camera
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Experience the future of photography with GlamX AI. Capture perfect moments with intelligent enhancements.
          </p>
          
          <div className="flex justify-center">
            <Link 
              href="/waitlist" 
              className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:from-[#9D72F0] hover:to-[#F06FBA] transition-all transform hover:scale-[1.02] text-center"
            >
              Join Our Waitlist
            </Link>
          </div>
        </div>

        {/* Hero Image - Onboarding Images Carousel */}
        <div className="mt-16 md:mt-24 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((num) => (
              <div key={num} className="group relative">
                <div className="bg-gradient-to-r from-[#8B5CF6]/20 to-[#EC4899]/20 rounded-3xl p-1 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                    <Image
                      src={`/onboarding-${num}.png`}
                      alt={`GlamX AI Interface ${num}`}
                      width={400}
                      height={800}
                      className="w-auto h-auto rounded-2xl transform transition-transform duration-500 group-hover:scale-105"
                      style={{ maxHeight: '700px' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="mt-24 md:mt-32">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#8B5CF6]/10 to-[#EC4899]/10 text-[#8B5CF6] font-semibold mb-4">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent mb-4">
              Revolutionary AI-Powered Photography
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our cutting-edge technology transforms your photos with intelligent enhancements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <div className="w-16 h-16 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform group-hover:rotate-6 group-hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">AI-Powered Enhancement</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Smart photo enhancements that automatically improve your images using cutting-edge AI technology
              </p>
            </div>

            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <div className="w-16 h-16 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform group-hover:rotate-6 group-hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">Context-Aware Camera</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Intelligent camera that adapts to your environment and lighting for consistently perfect shots
              </p>
            </div>

            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <div className="w-16 h-16 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform group-hover:rotate-6 group-hover:scale-110">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">Professional Results</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Achieve stunning, professional-quality photos effortlessly with our advanced AI enhancement
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 md:mt-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] opacity-90 rounded-3xl"></div>
          <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-10 mix-blend-overlay"></div>
          <div className="relative bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-3xl p-8 md:p-16 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl rounded-3xl transform -skew-y-2"></div>
            <div className="relative">
              <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-white font-semibold mb-6 backdrop-blur-sm">
                Limited Time Offer
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to Transform Your Photography?
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
                Join our exclusive waitlist today and be the first to experience the future of AI-powered photography.
                Early access members receive special benefits!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/waitlist" 
                  className="inline-block bg-white text-[#8B5CF6] font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition-all transform hover:scale-[1.02] hover:shadow-xl"
                >
                  Join Waitlist Now
                </Link>
                <Link
                  href="#features"
                  className="inline-block bg-white/10 backdrop-blur-sm text-white font-bold py-4 px-8 rounded-xl hover:bg-white/20 transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/20 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-gray-600">
            <p>© {new Date().getFullYear()} GlamX AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}