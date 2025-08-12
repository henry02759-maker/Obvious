import React, { useState } from 'react'
import { Search, BookOpen, Play, Clock, User, TrendingUp, Leaf, Droplets, Bug } from 'lucide-react'

const Education = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen },
    { id: 'crops', name: 'Crop Management', icon: Leaf },
    { id: 'irrigation', name: 'Water & Irrigation', icon: Droplets },
    { id: 'pests', name: 'Pest Control', icon: Bug },
    { id: 'soil', name: 'Soil Health', icon: TrendingUp },
  ]

  const articles = [
    {
      id: 1,
      title: 'Sustainable Crop Rotation Techniques for Maximum Yield',
      description: 'Learn how to implement effective crop rotation strategies that improve soil health and increase your harvest yields.',
      category: 'crops',
      readTime: '8 min read',
      author: 'Dr. Sarah Johnson',
      image: 'https://images.pexels.com/photos/2132203/pexels-photo-2132203.jpeg?auto=compress&cs=tinysrgb&w=600',
      difficulty: 'Intermediate',
    },
    {
      id: 2,
      title: 'Smart Irrigation Systems: Technology for Water Conservation',
      description: 'Discover modern irrigation technologies that can reduce water consumption while maintaining optimal crop growth.',
      category: 'irrigation',
      readTime: '12 min read',
      author: 'Mike Chen',
      image: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=600',
      difficulty: 'Advanced',
    },
    {
      id: 3,
      title: 'Organic Pest Management: Natural Solutions for Healthy Crops',
      description: 'Explore eco-friendly pest control methods that protect your crops without harmful chemicals.',
      category: 'pests',
      readTime: '6 min read',
      author: 'Lisa Rodriguez',
      image: 'https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=600',
      difficulty: 'Beginner',
    },
    {
      id: 4,
      title: 'Soil Testing and Nutrient Management Best Practices',
      description: 'Understanding soil composition and implementing proper nutrient management for optimal plant growth.',
      category: 'soil',
      readTime: '10 min read',
      author: 'Dr. Robert Kim',
      image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=600',
      difficulty: 'Intermediate',
    },
    {
      id: 5,
      title: 'Climate-Resilient Farming: Adapting to Weather Changes',
      description: 'Strategies for protecting your crops and adapting farming practices to changing weather patterns.',
      category: 'crops',
      readTime: '15 min read',
      author: 'Emma Thompson',
      image: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=600',
      difficulty: 'Advanced',
    },
    {
      id: 6,
      title: 'Drip Irrigation Setup: A Step-by-Step Guide',
      description: 'Complete guide to installing and maintaining drip irrigation systems for efficient water use.',
      category: 'irrigation',
      readTime: '7 min read',
      author: 'John Martinez',
      image: 'https://images.pexels.com/photos/296230/pexels-photo-296230.jpeg?auto=compress&cs=tinysrgb&w=600',
      difficulty: 'Beginner',
    },
  ]

  const problemSolving = [
    {
      title: 'Crop Disease Diagnostic Tool',
      description: 'Upload photos of your crops to get instant disease identification and treatment recommendations.',
      action: 'Start Diagnosis',
      icon: Bug,
      color: 'from-red-500 to-red-600',
    },
    {
      title: 'Soil pH Calculator',
      description: 'Input your soil test results to get personalized pH adjustment recommendations.',
      action: 'Calculate Now',
      icon: TrendingUp,
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      title: 'Irrigation Scheduler',
      description: 'Get customized watering schedules based on your crops, location, and weather data.',
      action: 'Create Schedule',
      icon: Droplets,
      color: 'from-blue-500 to-blue-600',
    },
  ]

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Agricultural Education Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expand your farming knowledge with expert guides, practical tutorials, and problem-solving tools designed for modern agriculture.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles, guides, and tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-green-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{category.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Problem Solving Tools */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Problem-Solving Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problemSolving.map((tool, index) => {
              const Icon = tool.icon
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-lg transition-all duration-300 group">
                  <div className={`bg-gradient-to-r ${tool.color} rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{tool.title}</h3>
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                    {tool.action}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        {/* Educational Articles */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Educational Resources</h2>
            <span className="text-gray-600">{filteredArticles.length} articles found</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-all duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(article.difficulty)}`}>
                      {article.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {article.author}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </div>
                  
                  <button className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Read Article
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-green-100 mb-6">
            Our community of experts is here to help! Post your questions in the forum and get personalized advice.
          </p>
          <button className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
            Ask the Community
          </button>
        </div>
      </div>
    </div>
  )
}

export default Education