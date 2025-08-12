import React, { useState, useEffect } from 'react'
import { Search, Plus, MessageCircle, ThumbsUp, User, Clock, Filter, TrendingUp } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

interface ForumPost {
  id: string
  title: string
  content: string
  category: string
  likes: number
  created_at: string
  user_id: string
  replies?: number
  author?: {
    full_name: string
    avatar_url?: string
  }
}

const Community = () => {
  const { user } = useAuth()
  const [posts, setPosts] = useState<ForumPost[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showNewPostForm, setShowNewPostForm] = useState(false)

  const categories = [
    'all', 'general', 'crops', 'livestock', 'equipment', 'weather', 'market-prices', 'organic'
  ]

  // Sample data for demonstration
  const samplePosts = [
    {
      id: '1',
      title: 'Best practices for organic tomato farming?',
      content: 'I\'m transitioning to organic farming and looking for advice on growing tomatoes without synthetic pesticides. What are your experiences with companion planting and natural pest control methods?',
      category: 'organic',
      likes: 15,
      created_at: '2025-01-01T10:00:00Z',
      user_id: 'sample1',
      replies: 8,
      author: {
        full_name: 'Sarah Johnson',
        avatar_url: null,
      },
    },
    {
      id: '2',
      title: 'Corn prices looking good this season - what are you seeing?',
      content: 'Local elevator is offering $4.85/bushel for December delivery. This seems higher than last year. Are you seeing similar prices in your area? Thinking about contracting some of my expected harvest.',
      category: 'market-prices',
      likes: 23,
      created_at: '2025-01-01T08:30:00Z',
      user_id: 'sample2',
      replies: 12,
      author: {
        full_name: 'Mike Chen',
        avatar_url: null,
      },
    },
    {
      id: '3',
      title: 'Drought-resistant wheat varieties - recommendations needed',
      content: 'With the changing climate patterns in our region, I\'m looking to switch to more drought-resistant wheat varieties. Has anyone had success with specific cultivars that can handle less rainfall?',
      category: 'crops',
      likes: 18,
      created_at: '2024-12-31T16:45:00Z',
      user_id: 'sample3',
      replies: 6,
      author: {
        full_name: 'David Rodriguez',
        avatar_url: null,
      },
    },
    {
      id: '4',
      title: 'Used tractor buying tips - what to look for?',
      content: 'Looking to buy my first used tractor (John Deere 5055E). What should I inspect before making the purchase? Any red flags to watch out for? Budget is around $25k.',
      category: 'equipment',
      likes: 31,
      created_at: '2024-12-31T14:20:00Z',
      user_id: 'sample4',
      replies: 15,
      author: {
        full_name: 'Emma Thompson',
        avatar_url: null,
      },
    },
    {
      id: '5',
      title: 'Cattle feed prices skyrocketing - alternatives?',
      content: 'Our usual cattle feed supplier has raised prices by 35% this quarter. Looking for cost-effective alternatives or tips on mixing our own feed. Anyone have experience with this?',
      category: 'livestock',
      likes: 27,
      created_at: '2024-12-31T11:15:00Z',
      user_id: 'sample5',
      replies: 9,
      author: {
        full_name: 'John Martinez',
        avatar_url: null,
      },
    },
    {
      id: '6',
      title: 'Weather forecast app recommendations for farmers',
      content: 'I\'ve been using the standard weather app, but I need something more detailed for farming decisions. What weather apps or services do you recommend for accurate precipitation and temperature forecasts?',
      category: 'weather',
      likes: 12,
      created_at: '2024-12-30T19:30:00Z',
      user_id: 'sample6',
      replies: 11,
      author: {
        full_name: 'Lisa Kim',
        avatar_url: null,
      },
    },
  ]

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('forum_posts')
        .select(`
          *,
          profiles:user_id (
            full_name,
            avatar_url
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      
      // If no posts in database, use sample data for demonstration
      setPosts(data && data.length > 0 ? data : samplePosts)
    } catch (error) {
      console.error('Error fetching posts:', error)
      // Use sample data as fallback
      setPosts(samplePosts)
    }
    setLoading(false)
  }

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    
    const diffInWeeks = Math.floor(diffInDays / 7)
    return `${diffInWeeks}w ago`
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      general: 'bg-gray-100 text-gray-800',
      crops: 'bg-green-100 text-green-800',
      livestock: 'bg-yellow-100 text-yellow-800',
      equipment: 'bg-blue-100 text-blue-800',
      weather: 'bg-purple-100 text-purple-800',
      'market-prices': 'bg-red-100 text-red-800',
      organic: 'bg-emerald-100 text-emerald-800',
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Community Forum</h1>
            <p className="text-xl text-gray-600">
              Connect with fellow farmers, share knowledge, and get expert advice from the agricultural community.
            </p>
          </div>
          {user && (
            <button
              onClick={() => setShowNewPostForm(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              New Post
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Posts</p>
                <p className="text-3xl font-bold text-gray-900">{posts.length}</p>
              </div>
              <div className="bg-green-100 rounded-full p-3">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Users</p>
                <p className="text-3xl font-bold text-gray-900">1.2K</p>
              </div>
              <div className="bg-blue-100 rounded-full p-3">
                <User className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Expert Contributors</p>
                <p className="text-3xl font-bold text-gray-900">50+</p>
              </div>
              <div className="bg-yellow-100 rounded-full p-3">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Likes</p>
                <p className="text-3xl font-bold text-gray-900">
                  {posts.reduce((sum, post) => sum + post.likes, 0)}
                </p>
              </div>
              <div className="bg-red-100 rounded-full p-3">
                <ThumbsUp className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search discussions and topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent capitalize"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Forum Posts */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Discussions</h2>
            <span className="text-gray-600">{filteredPosts.length} discussions</span>
          </div>

          <div className="space-y-6">
            {filteredPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-all duration-300 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="bg-gray-100 rounded-full p-2">
                      <User className="h-6 w-6 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-green-600 transition-colors cursor-pointer">
                          {post.title}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getCategoryColor(post.category)}`}>
                          {post.category.replace('-', ' ')}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3 line-clamp-2">{post.content}</p>
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {post.author?.full_name || 'Anonymous'}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatTimeAgo(post.created_at)}
                        </div>
                        <div className="flex items-center">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          {post.replies || 0} replies
                        </div>
                        <div className="flex items-center">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {post.likes} likes
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <button className="text-green-600 hover:text-green-700 font-medium transition-colors">
                    Read More
                  </button>
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-green-600 transition-colors">
                      <ThumbsUp className="h-4 w-4" />
                      <span>Like</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-green-600 transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      <span>Reply</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6">
              <MessageCircle className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No discussions found</h3>
            <p className="text-gray-600 mb-6">Be the first to start a conversation in this category!</p>
            {user ? (
              <button
                onClick={() => setShowNewPostForm(true)}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Start New Discussion
              </button>
            ) : (
              <a
                href="/login"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-block"
              >
                Sign In to Post
              </a>
            )}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Join the Conversation</h2>
          <p className="text-green-100 mb-6">
            Share your farming experiences, ask questions, and learn from thousands of agricultural professionals.
          </p>
          {user ? (
            <button
              onClick={() => setShowNewPostForm(true)}
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              Start Your First Discussion
            </button>
          ) : (
            <a
              href="/signup"
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-block"
            >
              Sign Up to Join
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default Community