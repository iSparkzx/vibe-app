'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Search,
  Filter,
  MapPin,
  Calendar,
  Users,
  Clock,
  Heart,
  Music,
  Coffee,
  Mountain,
  Gamepad2,
  Camera,
  Palette,
  ChevronRight,
  Star
} from 'lucide-react'
import Link from 'next/link'

const categories = [
  { id: 'all', name: 'All Events', icon: Sparkles },
  { id: 'music', name: 'Music', icon: Music },
  { id: 'food', name: 'Food & Drink', icon: Coffee },
  { id: 'outdoors', name: 'Outdoors', icon: Mountain },
  { id: 'games', name: 'Games', icon: Gamepad2 },
  { id: 'art', name: 'Art', icon: Palette },
  { id: 'photography', name: 'Photography', icon: Camera },
]

const mockEvents = [
  {
    id: '1',
    title: 'Jazz Night at The Spot',
    category: 'music',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&h=600&fit=crop',
    date: 'Tonight',
    time: '8:00 PM',
    location: 'Wynwood, Miami',
    attendees: 23,
    matchScore: 95,
    description: 'Live jazz trio, craft cocktails, and good vibes.',
    goingProfiles: [
      { name: 'Sarah', avatar: 'https://ui-avatars.com/api/?name=Sarah&background=ed751a&color=fff' },
      { name: 'Mike', avatar: 'https://ui-avatars.com/api/?name=Mike&background=de5b10&color=fff' },
      { name: 'Alex', avatar: 'https://ui-avatars.com/api/?name=Alex&background=f6ba77&color=fff' },
    ],
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Sunrise Hike - Everglades',
    category: 'outdoors',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
    date: 'Saturday',
    time: '6:00 AM',
    location: 'Everglades, FL',
    attendees: 12,
    matchScore: 88,
    description: 'Early morning hike with breakfast after. Beginners welcome!',
    goingProfiles: [
      { name: 'Emma', avatar: 'https://ui-avatars.com/api/?name=Emma&background=ed751a&color=fff' },
      { name: 'Jack', avatar: 'https://ui-avatars.com/api/?name=Jack&background=de5b10&color=fff' },
    ],
    isFeatured: false,
  },
  {
    id: '3',
    title: 'Board Game Meetup',
    category: 'games',
    image: 'https://images.unsplash.com/photo-1632501641765-e568d28b0015?w=800&h=600&fit=crop',
    date: 'Tomorrow',
    time: '7:00 PM',
    location: 'Brickell, Miami',
    attendees: 8,
    matchScore: 92,
    description: 'Catan, Wingspan, and more. All skill levels!',
    goingProfiles: [
      { name: 'Chris', avatar: 'https://ui-avatars.com/api/?name=Chris&background=ed751a&color=fff' },
    ],
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Street Photography Walk',
    category: 'photography',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop',
    date: 'Sunday',
    time: '10:00 AM',
    location: 'Little Havana, Miami',
    attendees: 15,
    matchScore: 85,
    description: 'Explore the colorful streets and capture unique moments.',
    goingProfiles: [
      { name: 'Nina', avatar: 'https://ui-avatars.com/api/?name=Nina&background=ed751a&color=fff' },
      { name: 'Tom', avatar: 'https://ui-avatars.com/api/?name=Tom&background=de5b10&color=fff' },
    ],
    isFeatured: true,
  },
  {
    id: '5',
    title: 'Coffee Cupping Session',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop',
    date: 'Thursday',
    time: '3:00 PM',
    location: 'Coral Gables, Miami',
    attendees: 6,
    matchScore: 78,
    description: 'Learn to taste coffee like a pro. Single origins featured.',
    goingProfiles: [
      { name: 'Lisa', avatar: 'https://ui-avatars.com/api/?name=Lisa&background=ed751a&color=fff' },
    ],
    isFeatured: false,
  },
  {
    id: '6',
    title: 'Gallery Opening: Local Artists',
    category: 'art',
    image: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&h=600&fit=crop',
    date: 'Friday',
    time: '7:00 PM',
    location: 'Design District, Miami',
    attendees: 45,
    matchScore: 90,
    description: 'Featuring 10 emerging Miami artists. Free wine.',
    goingProfiles: [
      { name: 'Maya', avatar: 'https://ui-avatars.com/api/?name=Maya&background=ed751a&color=fff' },
      { name: 'David', avatar: 'https://ui-avatars.com/api/?name=David&background=de5b10&color=fff' },
      { name: 'Sophie', avatar: 'https://ui-avatars.com/api/?name=Sophie&background=f6ba77&color=fff' },
    ],
    isFeatured: true,
  },
]

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredEvents = mockEvents.filter(event => {
    const matchesCategory = activeCategory === 'all' || event.category === activeCategory
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen mesh-bg noise">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vibe-500 to-vibe-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">Vibe</span>
          </Link>
          
          {/* Search */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-night-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-night-800/50 border border-night-700 focus:border-vibe-500 focus:outline-none text-sm text-white placeholder:text-night-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-night-800 transition-colors">
              <Filter className="w-5 h-5 text-night-300" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vibe-400 to-vibe-600" />
          </div>
        </div>

        {/* Category tabs */}
        <div className="border-t border-night-800">
          <div className="max-w-7xl mx-auto px-6 py-3 overflow-x-auto">
            <div className="flex items-center gap-2">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      activeCategory === category.id
                        ? 'bg-vibe-500 text-white'
                        : 'bg-night-800/50 text-night-300 hover:bg-night-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section: Featured */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-2xl flex items-center gap-2">
                <Star className="w-5 h-5 text-vibe-400" />
                Featured This Week
              </h2>
              <button className="text-sm text-vibe-400 hover:text-vibe-300 flex items-center gap-1">
                See all <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.filter(e => e.isFeatured).map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <EventCard event={event} featured />
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section: All Events */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-2xl">
                {activeCategory === 'all' ? 'All Events' : categories.find(c => c.id === activeCategory)?.name}
              </h2>
              <span className="text-sm text-night-400">{filteredEvents.length} events</span>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <EventCard event={event} />
                </motion.div>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-20">
                <p className="text-night-400 text-lg">No events found matching your criteria.</p>
                <button 
                  onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                  className="mt-4 text-vibe-400 hover:text-vibe-300"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-night-800 md:hidden">
        <div className="flex items-center justify-around py-4">
          <button className="flex flex-col items-center gap-1 text-vibe-400">
            <Sparkles className="w-6 h-6" />
            <span className="text-xs">Discover</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-night-400">
            <Calendar className="w-6 h-6" />
            <span className="text-xs">My Events</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-night-400">
            <Users className="w-6 h-6" />
            <span className="text-xs">Connections</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-night-400">
            <Heart className="w-6 h-6" />
            <span className="text-xs">Saved</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

interface EventCardProps {
  event: typeof mockEvents[0]
  featured?: boolean
}

function EventCard({ event, featured }: EventCardProps) {
  return (
    <Link href={`/event/${event.id}`}>
      <div className={`event-card group cursor-pointer ${featured ? 'lg:col-span-1' : ''}`}>
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-transparent to-transparent" />
          
          {/* Match score */}
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full glass text-xs font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-vibe-400" />
            {event.matchScore}% match
          </div>

          {/* Save button */}
          <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            className="absolute top-3 left-3 p-2 rounded-full glass opacity-0 group-hover:opacity-100 transition-opacity hover:bg-night-700"
          >
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-lg group-hover:text-vibe-400 transition-colors">{event.title}</h3>
          <p className="text-night-400 text-sm mt-1 line-clamp-1">{event.description}</p>
          
          {/* Meta */}
          <div className="flex items-center gap-4 mt-3 text-sm text-night-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {event.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {event.time}
            </span>
          </div>
          
          <div className="flex items-center gap-1 mt-2 text-sm text-night-400">
            <MapPin className="w-4 h-4" />
            {event.location}
          </div>

          {/* Attendees */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-night-800">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {event.goingProfiles.map((profile, i) => (
                  <img 
                    key={i}
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-7 h-7 rounded-full border-2 border-night-900"
                  />
                ))}
              </div>
              <span className="text-xs text-night-400">
                +{event.attendees - event.goingProfiles.length} going
              </span>
            </div>
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="text-xs font-medium text-vibe-400 hover:text-vibe-300"
            >
              See who's going
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
