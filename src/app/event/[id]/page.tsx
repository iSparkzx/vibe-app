'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  ChevronLeft,
  MapPin,
  Calendar,
  Clock,
  Users,
  Heart,
  Share2,
  MessageCircle,
  Check,
  ExternalLink
} from 'lucide-react'
import Link from 'next/link'

// Mock event data (in production, fetch by ID)
const event = {
  id: '1',
  title: 'Jazz Night at The Spot',
  category: 'music',
  image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&h=800&fit=crop',
  date: 'Friday, January 31',
  time: '8:00 PM - 11:00 PM',
  location: 'The Spot Jazz Club',
  address: '123 NW 23rd St, Wynwood, Miami, FL 33127',
  attendees: 23,
  matchScore: 95,
  description: `Join us for an unforgettable evening of live jazz in the heart of Wynwood. 

The Mike Torres Trio will be performing classic standards and original compositions in an intimate setting. 

What to expect:
• Live jazz trio (piano, bass, drums)
• Craft cocktails and small plates
• Conversation-friendly atmosphere
• Great for meeting fellow jazz enthusiasts

Whether you're a jazz aficionado or just discovering the genre, this is the perfect opportunity to enjoy world-class music and connect with others who share your passion.`,
  host: {
    name: 'Miami Jazz Society',
    avatar: 'https://ui-avatars.com/api/?name=MJS&background=ed751a&color=fff',
    events: 42,
  },
  attendeesList: [
    { id: '1', name: 'Sarah M.', avatar: 'https://ui-avatars.com/api/?name=Sarah+M&background=ed751a&color=fff', bio: 'Jazz lover, coffee addict', matchScore: 92 },
    { id: '2', name: 'Mike T.', avatar: 'https://ui-avatars.com/api/?name=Mike+T&background=de5b10&color=fff', bio: 'Musician & night owl', matchScore: 88 },
    { id: '3', name: 'Alex R.', avatar: 'https://ui-avatars.com/api/?name=Alex+R&background=f6ba77&color=fff', bio: 'New to Miami, looking to meet people', matchScore: 85 },
    { id: '4', name: 'Jordan K.', avatar: 'https://ui-avatars.com/api/?name=Jordan+K&background=ed751a&color=fff', bio: 'Photographer & music enthusiast', matchScore: 78 },
    { id: '5', name: 'Chris P.', avatar: 'https://ui-avatars.com/api/?name=Chris+P&background=de5b10&color=fff', bio: 'Weekend explorer', matchScore: 75 },
  ],
  price: 'Free',
  tags: ['Jazz', 'Live Music', 'Nightlife', 'Wynwood'],
}

export default function EventPage() {
  const [isGoing, setIsGoing] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="min-h-screen mesh-bg noise">
      {/* Hero */}
      <div className="relative h-80 md:h-96">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/50 to-transparent" />
        
        {/* Back button */}
        <Link 
          href="/discover"
          className="absolute top-6 left-6 p-2 rounded-full glass hover:bg-night-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>

        {/* Actions */}
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className={`p-2 rounded-full glass transition-colors ${isSaved ? 'bg-vibe-500/20 text-vibe-400' : 'hover:bg-night-700'}`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 rounded-full glass hover:bg-night-700 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Match score */}
        <div className="absolute bottom-6 right-6 px-4 py-2 rounded-full glass flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-vibe-400" />
          <span className="font-semibold">{event.matchScore}% match</span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-10 pb-32">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="md:col-span-2 space-y-6">
            {/* Title card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-3xl p-6"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                {event.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-night-800 text-xs text-night-300">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="font-display font-bold text-3xl md:text-4xl">{event.title}</h1>
              
              {/* Host */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-night-800">
                <img src={event.host.avatar} alt={event.host.name} className="w-12 h-12 rounded-full" />
                <div>
                  <p className="font-medium">Hosted by {event.host.name}</p>
                  <p className="text-sm text-night-400">{event.host.events} events organized</p>
                </div>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-3xl p-6"
            >
              <h2 className="font-display font-semibold text-xl mb-4">Event Details</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-vibe-500/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-vibe-400" />
                  </div>
                  <div>
                    <p className="font-medium">{event.date}</p>
                    <p className="text-sm text-night-400">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-vibe-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-vibe-400" />
                  </div>
                  <div>
                    <p className="font-medium">{event.location}</p>
                    <p className="text-sm text-night-400">{event.address}</p>
                    <a href="#" className="text-sm text-vibe-400 hover:text-vibe-300 inline-flex items-center gap-1 mt-1">
                      Get directions <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-vibe-500/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-vibe-400" />
                  </div>
                  <div>
                    <p className="font-medium">{event.attendees} people going</p>
                    <p className="text-sm text-night-400">Capacity: ~50 people</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-3xl p-6"
            >
              <h2 className="font-display font-semibold text-xl mb-4">About This Event</h2>
              <div className="text-night-300 whitespace-pre-line">{event.description}</div>
            </motion.div>

            {/* Attendees */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-semibold text-xl">Who's Going</h2>
                <span className="text-sm text-night-400">{event.attendees} attending</span>
              </div>
              
              <div className="space-y-4">
                {event.attendeesList.map((attendee) => (
                  <div key={attendee.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={attendee.avatar} alt={attendee.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <p className="font-medium">{attendee.name}</p>
                        <p className="text-sm text-night-400">{attendee.bio}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-vibe-400 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {attendee.matchScore}%
                      </span>
                      <button className="p-2 rounded-full hover:bg-night-700 transition-colors">
                        <MessageCircle className="w-4 h-4 text-night-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 py-3 rounded-xl bg-night-800 hover:bg-night-700 text-sm font-medium transition-colors">
                View all {event.attendees} attendees
              </button>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass rounded-3xl p-6 sticky top-6"
            >
              <div className="text-center mb-6">
                <p className="text-3xl font-display font-bold">{event.price}</p>
                <p className="text-sm text-night-400 mt-1">Entry</p>
              </div>

              <button
                onClick={() => setIsGoing(!isGoing)}
                className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  isGoing 
                    ? 'bg-vibe-500/20 text-vibe-400 border border-vibe-500' 
                    : 'btn-primary'
                }`}
              >
                {isGoing ? (
                  <>
                    <Check className="w-5 h-5" />
                    You're Going!
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    RSVP - I'm Going
                  </>
                )}
              </button>

              {isGoing && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-night-400 mt-4"
                >
                  Added to your calendar. See you there!
                </motion.p>
              )}

              <div className="mt-6 pt-6 border-t border-night-800">
                <p className="text-sm text-night-400 mb-3">Share with friends</p>
                <div className="flex items-center gap-2">
                  <button className="flex-1 py-2 rounded-lg bg-night-800 hover:bg-night-700 text-sm transition-colors">
                    Copy Link
                  </button>
                  <button className="flex-1 py-2 rounded-lg bg-night-800 hover:bg-night-700 text-sm transition-colors">
                    Message
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
