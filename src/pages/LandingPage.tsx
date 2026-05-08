import { useState } from 'react'

function LandingPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      // In a real app, you'd send this to a backend
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600">ResuMAI</div>
        <div className="space-x-8 hidden md:flex items-center">
          <a href="#features" className="hover:text-indigo-600 transition">Features</a>
          <a href="#testimonials" className="hover:text-indigo-600 transition">Testimonials</a>
          <a href="/login" className="text-gray-600 hover:text-indigo-600 transition">Login</a>
          <a href="/signup" className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition">Get Started</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Build Your Dream Career with <span className="text-indigo-600">AI-Powered</span> Resumes
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Stop struggling with formatting and keywords. ResuMAI uses advanced AI to craft professional, ATS-optimized resumes tailored to your dream job in minutes.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a href="#waitlist" className="bg-indigo-600 text-white text-lg px-8 py-4 rounded-xl hover:bg-indigo-700 transition w-full sm:w-auto">
            Get Early Access
          </a>
          <a href="#features" className="text-gray-600 hover:text-indigo-600 transition font-medium">
            See how it works →
          </a>
        </div>
        <div className="mt-16 bg-gray-50 border border-gray-200 rounded-2xl p-4 shadow-xl">
           <div className="h-64 md:h-96 bg-indigo-50 rounded-lg flex items-center justify-center border-2 border-dashed border-indigo-200">
             <span className="text-indigo-400 font-medium italic">Dashboard Preview Placeholder</span>
           </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose ResuMAI?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our AI handles the heavy lifting so you can focus on acing the interview.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Generation</h3>
              <p className="text-gray-600">Upload your old resume or LinkedIn profile and get a modern, polished version in seconds.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">ATS-Optimized</h3>
              <p className="text-gray-600">Our templates are designed to pass through Applicant Tracking Systems, ensuring you get seen by humans.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Tailoring</h3>
              <p className="text-gray-600">The AI automatically adapts your bullet points to match the specific keywords in a job description.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by over 10,000+ job seekers</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Hear from users who landed their dream roles at top companies.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
           <div className="bg-indigo-600 p-8 rounded-3xl text-white">
             <p className="text-lg italic mb-6">"ResuMAI helped me land an interview at a FAANG company within a week of using it. The AI tailoring is genuinely magic."</p>
             <div className="flex items-center">
               <div className="w-12 h-12 bg-indigo-400 rounded-full mr-4"></div>
               <div>
                 <div className="font-bold">Sarah Jenkins</div>
                 <div className="text-indigo-200">Software Engineer @ TechCo</div>
               </div>
             </div>
           </div>
           <div className="bg-gray-100 p-8 rounded-3xl">
             <p className="text-lg italic mb-6 text-gray-700">"I used to spend hours tweaking my resume for every application. Now it takes me 2 minutes. I can't recommend this enough."</p>
             <div className="flex items-center">
               <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
               <div>
                 <div className="font-bold">Michael Chen</div>
                 <div className="text-gray-500">Product Manager</div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="bg-indigo-600 py-24 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Join the Future of Job Hunting</h2>
          <p className="text-xl text-indigo-100 mb-10">We're launching soon! Sign up for early access and get 50% off our pro plan for life.</p>
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-grow px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="bg-white text-indigo-600 font-bold px-8 py-4 rounded-xl hover:bg-indigo-50 transition">
                Notify Me
              </button>
            </form>
          ) : (
            <div className="bg-indigo-500 p-8 rounded-2xl animate-bounce">
              <h3 className="text-2xl font-bold mb-2">You're on the list! 🚀</h3>
              <p>We'll email you as soon as we open the doors.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-100 text-center text-gray-500">
        <p>© 2024 ResuMAI. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default LandingPage
