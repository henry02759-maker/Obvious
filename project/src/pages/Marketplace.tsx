import React, { useState, useEffect } from 'react'
import { Search, Filter, MapPin, DollarSign, Plus, Heart, Star } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

interface MarketplaceItem {
  id: string
  title: string
  description: string
  price: number
  category: string
  location: string
  image_url: string | null
  status: string
  created_at: string
  user_id: string
}

const Marketplace = () => {
  const { user } = useAuth()
  const [items, setItems] = useState<MarketplaceItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showListingForm, setShowListingForm] = useState(false)

  const categories = [
    'all', 'seeds', 'equipment', 'fertilizers', 'crops', 'livestock', 'tools'
  ]

  // Sample data for demonstration
  const sampleItems = [
    {
      id: '1',
      title: 'Organic Tomato Seeds - Heirloom Variety',
      description: 'High-quality heirloom tomato seeds, perfect for organic farming. Excellent germination rate and disease resistance.',
      price: 25.99,
      category: 'seeds',
      location: 'California, USA',
      image_url: 'https://images.pexels.com/photos/1268101/pexels-photo-1268101.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'active',
      created_at: '2025-01-01',
      user_id: 'sample',
    },
    {
      id: '2',
      title: 'John Deere Tractor - Model 5055E',
      description: 'Well-maintained compact utility tractor with 55 horsepower. Perfect for small to medium farms.',
      price: 28500.00,
      category: 'equipment',
      location: 'Texas, USA',
      image_url: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'active',
      created_at: '2025-01-01',
      user_id: 'sample',
    },
    {
      id: '3',
      title: 'Organic Fertilizer - 50lb Bags',
      description: 'Premium organic fertilizer blend, perfect for vegetable gardens and crop fields. Rich in nutrients.',
      price: 45.00,
      category: 'fertilizers',
      location: 'Iowa, USA',
      image_url: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'active',
      created_at: '2025-01-01',
      user_id: 'sample',
    },
    {
      id: '4',
      title: 'Fresh Organic Corn - 100 lbs',
      description: 'Sweet corn harvested this week. Perfect for farmers markets or direct sales. Non-GMO and organic certified.',
      price: 75.00,
      category: 'crops',
      location: 'Nebraska, USA',
      image_url: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'active',
      created_at: '2025-01-01',
      user_id: 'sample',
    },
    {
      id: '5',
      title: 'Professional Pruning Shears Set',
      description: 'High-quality steel pruning shears with ergonomic handles. Perfect for fruit trees and vineyard maintenance.',
      price: 89.99,
      category: 'tools',
      location: 'Oregon, USA',
      image_url: 'https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'active',
      created_at: '2025-01-01',
      user_id: 'sample',
    },
    {
      id: '6',
      title: 'Irrigation Sprinkler System - Complete Kit',
      description: 'Complete sprinkler irrigation system for up to 2 acres. Includes timers, pipes, and installation guide.',
      price: 1250.00,
      category: 'equipment',
      location: 'Arizona, USA',
      image_url: 'https://images.pexels.com/photos/296230/pexels-photo-296230.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'active',
      created_at: '2025-01-01',
      user_id: 'sample',
    },
  ]

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('marketplace_items')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      if (error) throw error
      
      // If no items in database, use sample data for demonstration
      setItems(data && data.length > 0 ? data : sampleItems)
    } catch (error) {
      console.error('Error fetching items:', error)
      // Use sample data as fallback
      setItems(sampleItems)
    }
    setLoading(false)
  }

  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Agricultural Marketplace</h1>
            <p className="text-xl text-gray-600">
              Buy and sell agricultural products, equipment, and supplies with fellow farmers.
            </p>
          </div>
          {user && (
            <button
              onClick={() => setShowListingForm(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Listing
            </button>
          )}
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products, equipment, and supplies..."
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
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Marketplace Items */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Available Items</h2>
            <span className="text-gray-600">{filteredItems.length} items found</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-all duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image_url || 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=600'}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors">
                    <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
                  </button>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium capitalize">
                      {item.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold text-green-600">
                      {formatPrice(item.price)}
                    </div>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.8</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    {item.location}
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                      Contact Seller
                    </button>
                    <button className="bg-gray-100 text-gray-600 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                      <DollarSign className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search criteria or browse different categories.</p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
              }}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Selling?</h2>
          <p className="text-green-100 mb-6">
            Join thousands of farmers and suppliers who are already trading on AgriNova's marketplace.
          </p>
          {user ? (
            <button
              onClick={() => setShowListingForm(true)}
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              Create Your First Listing
            </button>
          ) : (
            <a
              href="/signup"
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-block"
            >
              Sign Up to Start Selling
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default Marketplace