import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, ShoppingCart, MessageCircle, TrendingUp, Users, Award, Plus } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

const Dashboard = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [stats, setStats] = useState({
    posts: 0,
    listings: 0,
    forumPosts: 0,
  })

  useEffect(() => {
    if (user) {
      fetchProfile()
      fetchUserStats()
    }
  }, [user])

  const fetchProfile = async () => {
    if (!user) return
    
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (!error && data) {
      setProfile(data)
    }
  }

  const fetchUserStats = async () => {
    if (!user) return

    const [marketplaceItems, forumPosts] = await Promise.all([
      supabase.from('marketplace_items').select('id').eq('user_id', user.id),
      supabase.from('forum_posts').select('id').eq('user_id', user.id),
    ])

    setStats({
      posts: 0,
      listings: marketplaceItems.data?.length || 0,
      forumPosts: forumPosts.data?.length || 0,
    })
  }

  const quickActions = [
    {
      title: 'Browse Education',
      description: 'Explore agricultural guides and resources',
      icon: BookOpen,
      link: '/education',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Visit Marketplace',
      description: 'Buy or sell agricultural products',
      icon: ShoppingCart,
      link: '/marketplace',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Join Community',
      description: 'Connect with other farmers',
      icon: MessageCircle,
      link: '/community',
      color: 'from-purple-500 to-purple-600',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl text-white p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {profile?.full_name || user?.email?.split('@')[0]}!
          </h1>
          <p className="text-green-100 text-lg">
            Ready to continue your agricultural journey? Here's what's happening on AgriNova today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Marketplace Listings</p>
                <p className="text-3xl font-bold text-gray-900">{stats.listings}</p>
              </div>
              <div className="bg-green-100 rounded-full p-3">
                <ShoppingCart className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Forum Posts</p>
                <p className="text-3xl font-bold text-gray-900">{stats.forumPosts}</p>
              </div>
              <div className="bg-purple-100 rounded-full p-3">
                <MessageCircle className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Experience Level</p>
                <p className="text-xl font-semibold text-gray-900 capitalize">
                  {profile?.experience_level || 'Beginner'}
                </p>
              </div>
              <div className="bg-yellow-100 rounded-full p-3">
                <Award className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Link
                  key={index}
                  to={action.link}
                  className="group bg-white rounded-xl p-6 shadow-sm border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`bg-gradient-to-r ${action.color} rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
                  <p className="text-gray-600">{action.description}</p>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="text-gray-900">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since:</span>
                <span className="text-gray-900">
                  {new Date(user?.created_at || '').toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Location:</span>
                <span className="text-gray-900">{profile?.location || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Farm Type:</span>
                <span className="text-gray-900">{profile?.farm_type || 'Not specified'}</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
              Edit Profile
            </button>
          </div>

          {/* Getting Started */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Getting Started</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Complete your profile</p>
                  <p className="text-sm text-gray-600">Add your location and farm details</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-gray-100 rounded-full p-1 mt-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Explore educational resources</p>
                  <p className="text-sm text-gray-600">Learn about sustainable farming practices</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-gray-100 rounded-full p-1 mt-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Join the community</p>
                  <p className="text-sm text-gray-600">Connect with fellow farmers and experts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard