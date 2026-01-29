'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  Users, 
  MapPin, 
  Calendar,
  Music,
  Palette,
  Coffee,
  Mountain,
  Gamepad2,
  Camera,
  ChevronRight,
  Heart,
  Zap
} from 'lucide-react'
import Link from 'next/link'

const interests = [
  { name: 'Live Jazz', icon: Music, color: '#ed751a' },
  { name: 'Art Walks', icon: Palette, color: '#f6ba77' },
  { name: 'Coffee Tastings', icon: Coffee, color: '#de5b10' },
  { name: 'Hiking Groups', icon: Mountain, color: '#ed751a' },
  { name: 'Board Games', icon: Gamepad2, color: '#f6ba77' },
  { name: 'Photography', icon: Camera, color: '#de5b10' },
]

const floatingEvents = [
  { title: 'Jazz Night @ Blue Note', attendees: 23, time: 'Tonight 8PM' },
  { title: 'Sunrise Hike - Everglades', attendees: 12, time: 'Sat 6AM' },
  { title: 'Board Game Meetup', attendees: 8, time: 'Tomorrow 7PM' },
  { title: 'Street Photography Walk', attendees: 15, time: 'Sun 10AM' },
]

export default function LandingPage() {
  const [activeInterest, setActiveInterest] = useState(0)
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveInterest((prev) => (prev + 1) % interests.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      // TODO: Connect to backend
    }
  }

  return (
    <div className="min-h-screen mesh-bg noise overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vibe-500 to-vibe-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">Vibe</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-night-300 hover:text-white transition-colors text-sm">How it works</a>
            <a href="#events" className="text-night-300 hover:text-white transition-colors text-sm">Discover</a>
            <Link href="/onboarding" className="btn-primary text-sm">
              Get Early Access
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Floating event cards - decorative */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingEvents.map((event, i) => (
            <motion.div
              key={event.title}
              className="absolute glass-light rounded-2xl p-4 w-64"
              style={{
                left: `${10 + (i % 2) * 70}%`,
                top: `${20 + Math.floor(i / 2) * 35}%`,
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                delay: i * 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <p className="text-sm font-medium text-white/80">{event.title}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-night-300">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" /> {event.attendees}
                </span>
                <span>{event.time}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left Column - Copy */}
          <div className="stagger">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-6"
            >
              <Zap className="w-4 h-4 text-vibe-400" />
              <span className="text-sm text-night-200">Now accepting early access signups</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display font-bold text-5xl md:text-7xl leading-tight"
            >
              Stop swiping.
              <br />
              <span className="gradient-text">Start living.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-xl text-night-300 max-w-lg"
            >
              Discover activities you actually want to do. Connect with people who share your passions. Make real connections through shared experiences.
            </motion.p>

            {/* Interest Tags */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {interests.map((interest, i) => {
                const Icon = interest.icon
                return (
                  <motion.span
                    key={interest.name}
                    className={`interest-tag flex items-center gap-2 ${i === activeInterest ? 'selected' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-4 h-4" style={{ color: i === activeInterest ? interest.color : undefined }} />
                    {interest.name}
                  </motion.span>
                )
              })}
            </motion.div>

            {/* CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-10"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-4"
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 px-6 py-4 rounded-full bg-night-800/50 border border-night-700 focus:border-vibe-500 focus:outline-none focus:ring-2 focus:ring-vibe-500/20 text-white placeholder:text-night-400 transition-all"
                      required
                    />
                    <button type="submit" className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap">
                      Get Early Access
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-vibe-500/10 border border-vibe-500/30"
                  >
                    <div className="w-10 h-10 rounded-full bg-vibe-500 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">You&apos;re on the list!</p>
                      <p className="text-sm text-night-300">We&apos;ll reach out when we launch in Miami.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <p className="mt-4 text-sm text-night-400">
                Launching in Miami • Fort Lauderdale • Coming soon
              </p>
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            {/* Phone mockup */}
            <div className="relative mx-auto w-80">
              <div className="absolute inset-0 bg-gradient-to-b from-vibe-500/30 to-transparent blur-3xl rounded-full" />
              <div className="relative animated-border rounded-[3rem] p-2">
                <div className="bg-night-900 rounded-[2.5rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="px-6 py-3 flex items-center justify-between text-xs text-night-400">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-2 border border-night-400 rounded-sm">
                        <div className="w-2/3 h-full bg-night-400 rounded-sm" />
                      </div>
                    </div>
                  </div>
                  
                  {/* App content preview */}
                  <div className="px-4 pb-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-night-400 text-sm">Good evening</p>
                        <p className="font-display font-semibold text-xl">Discover Tonight</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vibe-400 to-vibe-600" />
                    </div>

                    {/* Event cards */}
                    <div className="space-y-3">
                      <div className="event-card p-4">
                        <div className="flex gap-4">
                          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-vibe-500/20 to-vibe-600/20 flex items-center justify-center">
                            <Music className="w-8 h-8 text-vibe-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold">Jazz Night @ The Spot</p>
                            <p className="text-sm text-night-400 mt-1">Tonight • 8:00 PM</p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex -space-x-2">
                                {[1,2,3].map(i => (
                                  <div key={i} className="w-6 h-6 rounded-full border-2 border-night-900 bg-gradient-to-br from-night-600 to-night-700" />
                                ))}
                              </div>
                              <span className="text-xs text-night-400">+18 going</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="event-card p-4 opacity-80">
                        <div className="flex gap-4">
                          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-vibe-500/20 to-vibe-600/20 flex items-center justify-center">
                            <Coffee className="w-8 h-8 text-vibe-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold">Coffee & Code</p>
                            <p className="text-sm text-night-400 mt-1">Tomorrow • 10:00 AM</p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex -space-x-2">
                                {[1,2].map(i => (
                                  <div key={i} className="w-6 h-6 rounded-full border-2 border-night-900 bg-gradient-to-br from-night-600 to-night-700" />
                                ))}
                              </div>
                              <span className="text-xs text-night-400">+7 going</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-night-600 flex items-start justify-center p-2">
            <motion.div 
              className="w-1 h-2 bg-vibe-500 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Connection through <span className="gradient-text">shared experiences</span>
            </h2>
            <p className="mt-4 text-night-300 text-lg max-w-2xl mx-auto">
              Skip the awkward small talk. Meet people doing what you love.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Pick your passions',
                description: 'Tell us what you love – jazz, hiking, pottery, board games. Our AI learns your vibe.',
              },
              {
                icon: Calendar,
                title: 'Discover events',
                description: 'See curated events matching your interests. From intimate gatherings to local hotspots.',
              },
              {
                icon: Users,
                title: 'Connect naturally',
                description: "See who's going. Break the ice before you arrive. Turn shared interests into real friendships.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative group"
              >
                <div className="glass rounded-3xl p-8 h-full transition-all duration-500 group-hover:border-vibe-500/30">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-vibe-500/20 to-vibe-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-7 h-7 text-vibe-400" />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3">{item.title}</h3>
                  <p className="text-night-300">{item.description}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-vibe-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-20 border-y border-night-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '2,400+', label: 'Waitlist signups' },
              { value: '$11B', label: 'Dating app market' },
              { value: '79%', label: 'Gen Z app fatigue' },
              { value: 'Miami', label: 'First launch city' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-display font-bold text-3xl md:text-4xl gradient-text">{stat.value}</p>
                <p className="text-night-400 text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-vibe-500/10 to-transparent" />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-4xl md:text-6xl">
              Ready to find your <span className="gradient-text">vibe</span>?
            </h2>
            <p className="mt-6 text-xl text-night-300">
              Join thousands already on the waitlist. Be first to discover a new way to connect.
            </p>
            <div className="mt-10">
              <Link href="/onboarding" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
                Join the Waitlist
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-night-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vibe-500 to-vibe-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-semibold">Vibe</span>
            </div>
            <p className="text-night-400 text-sm">
              © 2026 Vibe. Built by FlowGrammatic.
            </p>
            <div className="flex items-center gap-6 text-sm text-night-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
