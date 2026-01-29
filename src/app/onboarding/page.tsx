'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Music,
  Palette,
  Coffee,
  Mountain,
  Gamepad2,
  Camera,
  Utensils,
  Book,
  Dumbbell,
  Wine,
  Bike,
  Mic,
  Film,
  Code,
  Heart,
  Flower2,
  Dog,
  Plane,
  Check,
  MapPin,
  User,
  Mail
} from 'lucide-react'
import Link from 'next/link'

const allInterests = [
  { id: 'jazz', name: 'Live Jazz', icon: Music, category: 'music' },
  { id: 'concerts', name: 'Concerts', icon: Mic, category: 'music' },
  { id: 'art', name: 'Art & Galleries', icon: Palette, category: 'creative' },
  { id: 'photography', name: 'Photography', icon: Camera, category: 'creative' },
  { id: 'coffee', name: 'Coffee Culture', icon: Coffee, category: 'food' },
  { id: 'wine', name: 'Wine Tastings', icon: Wine, category: 'food' },
  { id: 'foodie', name: 'Food Adventures', icon: Utensils, category: 'food' },
  { id: 'hiking', name: 'Hiking', icon: Mountain, category: 'outdoors' },
  { id: 'biking', name: 'Cycling', icon: Bike, category: 'outdoors' },
  { id: 'fitness', name: 'Fitness', icon: Dumbbell, category: 'wellness' },
  { id: 'yoga', name: 'Yoga & Wellness', icon: Flower2, category: 'wellness' },
  { id: 'gaming', name: 'Board Games', icon: Gamepad2, category: 'social' },
  { id: 'books', name: 'Book Clubs', icon: Book, category: 'social' },
  { id: 'movies', name: 'Film Screenings', icon: Film, category: 'entertainment' },
  { id: 'tech', name: 'Tech Meetups', icon: Code, category: 'professional' },
  { id: 'pets', name: 'Dog Parks', icon: Dog, category: 'lifestyle' },
  { id: 'travel', name: 'Travel Groups', icon: Plane, category: 'lifestyle' },
  { id: 'dating', name: 'Singles Events', icon: Heart, category: 'dating' },
]

const steps = [
  { id: 'interests', title: 'What are you into?', subtitle: 'Pick at least 3 interests' },
  { id: 'mode', title: 'How do you want to connect?', subtitle: 'You can always change this later' },
  { id: 'location', title: 'Where are you based?', subtitle: 'We\'ll show you events nearby' },
  { id: 'profile', title: 'Almost there!', subtitle: 'Join the waitlist' },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [mode, setMode] = useState<'social' | 'dating' | 'both' | null>(null)
  const [location, setLocation] = useState('')
  const [profile, setProfile] = useState({ name: '', email: '' })
  const [isComplete, setIsComplete] = useState(false)

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    )
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0: return selectedInterests.length >= 3
      case 1: return mode !== null
      case 2: return location.length > 0
      case 3: return profile.name && profile.email
      default: return false
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Submit
      setIsComplete(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  return (
    <div className="min-h-screen mesh-bg noise flex flex-col">
      {/* Header */}
      <header className="p-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vibe-500 to-vibe-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">Vibe</span>
        </Link>
        
        {/* Progress */}
        <div className="flex items-center gap-2">
          {steps.map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i <= currentStep 
                  ? 'w-8 bg-vibe-500' 
                  : 'w-2 bg-night-700'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {isComplete ? (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-md"
            >
              <motion.div 
                className="w-24 h-24 rounded-full bg-gradient-to-br from-vibe-500 to-vibe-600 flex items-center justify-center mx-auto mb-8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Check className="w-12 h-12 text-white" />
              </motion.div>
              <h1 className="font-display font-bold text-4xl mb-4">You're in!</h1>
              <p className="text-night-300 text-lg mb-8">
                Thanks for joining the waitlist, {profile.name.split(' ')[0]}! We'll reach out when we launch in your area.
              </p>
              <div className="glass rounded-2xl p-6 text-left">
                <p className="text-sm text-night-400 mb-4">Your vibe profile:</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedInterests.slice(0, 5).map(id => {
                    const interest = allInterests.find(i => i.id === id)
                    if (!interest) return null
                    const Icon = interest.icon
                    return (
                      <span key={id} className="interest-tag selected flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {interest.name}
                      </span>
                    )
                  })}
                  {selectedInterests.length > 5 && (
                    <span className="interest-tag">+{selectedInterests.length - 5} more</span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-2 text-night-300">
                    <MapPin className="w-4 h-4" /> {location}
                  </span>
                  <span className="flex items-center gap-2 text-night-300">
                    {mode === 'both' ? '🤝 Social + Dating' : mode === 'dating' ? '❤️ Dating' : '🤝 Social'}
                  </span>
                </div>
              </div>
              <Link href="/" className="btn-secondary inline-flex items-center gap-2 mt-8">
                Back to Home
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl"
            >
              <div className="text-center mb-10">
                <h1 className="font-display font-bold text-3xl md:text-4xl">{steps[currentStep].title}</h1>
                <p className="text-night-400 mt-2">{steps[currentStep].subtitle}</p>
              </div>

              {/* Step 0: Interests */}
              {currentStep === 0 && (
                <div className="flex flex-wrap gap-3 justify-center">
                  {allInterests.map((interest, i) => {
                    const Icon = interest.icon
                    const isSelected = selectedInterests.includes(interest.id)
                    return (
                      <motion.button
                        key={interest.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onClick={() => toggleInterest(interest.id)}
                        className={`interest-tag flex items-center gap-2 ${isSelected ? 'selected' : ''}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon className="w-4 h-4" />
                        {interest.name}
                      </motion.button>
                    )
                  })}
                </div>
              )}

              {/* Step 1: Mode */}
              {currentStep === 1 && (
                <div className="grid gap-4 max-w-md mx-auto">
                  {[
                    { id: 'social', title: 'Make friends', description: 'Connect with people who share your interests', emoji: '🤝' },
                    { id: 'dating', title: 'Find dates', description: 'Meet singles at events and activities', emoji: '❤️' },
                    { id: 'both', title: 'Both!', description: 'Open to friendships and romantic connections', emoji: '✨' },
                  ].map((option) => (
                    <motion.button
                      key={option.id}
                      onClick={() => setMode(option.id as 'social' | 'dating' | 'both')}
                      className={`glass rounded-2xl p-6 text-left transition-all duration-300 ${
                        mode === option.id 
                          ? 'border-vibe-500 bg-vibe-500/10' 
                          : 'hover:border-night-600'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{option.emoji}</span>
                        <div>
                          <p className="font-semibold text-lg">{option.title}</p>
                          <p className="text-night-400 text-sm">{option.description}</p>
                        </div>
                        {mode === option.id && (
                          <div className="ml-auto w-6 h-6 rounded-full bg-vibe-500 flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}

              {/* Step 2: Location */}
              {currentStep === 2 && (
                <div className="max-w-md mx-auto">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-night-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City, State or ZIP"
                      className="w-full px-12 py-4 rounded-2xl bg-night-800/50 border border-night-700 focus:border-vibe-500 focus:outline-none focus:ring-2 focus:ring-vibe-500/20 text-white placeholder:text-night-500 text-lg"
                    />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2 justify-center">
                    {['Miami, FL', 'Fort Lauderdale, FL', 'West Palm Beach, FL', 'Orlando, FL'].map((city) => (
                      <button
                        key={city}
                        onClick={() => setLocation(city)}
                        className={`px-4 py-2 rounded-full text-sm transition-all ${
                          location === city 
                            ? 'bg-vibe-500 text-white' 
                            : 'bg-night-800 text-night-300 hover:bg-night-700'
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                  <p className="text-center text-night-500 text-sm mt-6">
                    Launching first in South Florida. More cities coming soon!
                  </p>
                </div>
              )}

              {/* Step 3: Profile */}
              {currentStep === 3 && (
                <div className="max-w-md mx-auto space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-night-400" />
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-12 py-4 rounded-2xl bg-night-800/50 border border-night-700 focus:border-vibe-500 focus:outline-none focus:ring-2 focus:ring-vibe-500/20 text-white placeholder:text-night-500 text-lg"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-night-400" />
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      placeholder="Email address"
                      className="w-full px-12 py-4 rounded-2xl bg-night-800/50 border border-night-700 focus:border-vibe-500 focus:outline-none focus:ring-2 focus:ring-vibe-500/20 text-white placeholder:text-night-500 text-lg"
                    />
                  </div>
                  <p className="text-center text-night-500 text-sm pt-2">
                    We'll never spam you. Just updates on launch and early access.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Navigation */}
      {!isComplete && (
        <footer className="p-6 flex items-center justify-between max-w-2xl mx-auto w-full">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              currentStep === 0 
                ? 'opacity-0 pointer-events-none' 
                : 'text-night-300 hover:text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          <p className="text-sm text-night-500">
            {currentStep === 0 && `${selectedInterests.length} selected`}
          </p>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`btn-primary flex items-center gap-2 ${
              !canProceed() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {currentStep === steps.length - 1 ? 'Join Waitlist' : 'Continue'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </footer>
      )}
    </div>
  )
}
