import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Museum, Clock, Globe, Users, Star, Play, RotateCcw, Eye, BookOpen } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8009'

function App() {
  const [artifacts, setArtifacts] = useState([])
  const [selectedArtifact, setSelectedArtifact] = useState(null)
  const [viewMode, setViewMode] = useState('gallery')
  const [museumStats, setMuseumStats] = useState(null)

  useEffect(() => {
    fetchArtifacts()
    fetchMuseumStats()
  }, [])

  const fetchArtifacts = async () => {
    try {
      const response = await axios.get(`${API_URL}/artifacts`)
      setArtifacts(response.data)
    } catch (error) {
      console.error('Failed to fetch artifacts:', error)
    }
  }

  const fetchMuseumStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`)
      setMuseumStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const exploreArtifact = async (artifactId) => {
    try {
      const response = await axios.post(`${API_URL}/explore`, { artifact_id: artifactId })
      setSelectedArtifact(response.data)
      setViewMode('explore')
    } catch (error) {
      console.error('Explore failed:', error)
    }
  }

  const COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6']

  const eraData = [
    { name: 'Ancient', value: 35 },
    { name: 'Medieval', value: 25 },
    { name: 'Renaissance', value: 20 },
    { name: 'Modern', value: 15 },
    { name: 'Contemporary', value: 5 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-amber-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Museum className="w-8 h-8 text-amber-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              HoloMuseum
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Globe className="w-4 h-4 text-amber-400" />
            <span>Virtual History</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Museum className="w-5 h-5 text-amber-400" />
              <span className="text-gray-400 text-sm">Artifacts</span>
            </div>
            <p className="text-3xl font-bold text-amber-400">{museumStats?.total_artifacts || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-orange-400" />
              <span className="text-gray-400 text-sm">Visitors</span>
            </div>
            <p className="text-3xl font-bold text-orange-400">{museumStats?.monthly_visitors || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-gray-400 text-sm">Rating</span>
            </div>
            <p className="text-3xl font-bold text-yellow-400">{museumStats?.avg_rating || 0}/5</p>
          </div>
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">Time Spent</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">{museumStats?.avg_time || 0}m</p>
          </div>
        </motion.div>

        {/* Artifact Gallery */}
        {viewMode === 'gallery' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-amber-500/20 rounded-2xl p-8 mb-8"
          >
            <h2 className="text-xl font-semibold mb-6 text-amber-400">Artifact Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {artifacts.map((artifact) => (
                <motion.div
                  key={artifact.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => exploreArtifact(artifact.id)}
                  className="bg-[#0a0a0f]/50 border border-amber-500/20 rounded-xl p-6 cursor-pointer hover:border-amber-500/40 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Museum className="w-5 h-5 text-amber-400" />
                    <span className="text-sm text-gray-400">{artifact.era}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{artifact.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{artifact.origin}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm">{artifact.rating}</span>
                    </div>
                    <span className="text-sm text-amber-400">Explore →</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Artifact Exploration */}
        {viewMode === 'explore' && selectedArtifact && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-amber-500/20 rounded-2xl p-8 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-amber-400">3D Artifact Exploration</h2>
              <button
                onClick={() => setViewMode('gallery')}
                className="flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-500/40 rounded-lg text-amber-400 hover:bg-amber-500/30 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Back to Gallery
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-[#0a0a0f]/50 rounded-xl p-8 flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <Museum className="w-24 h-24 text-amber-400 mx-auto mb-4" />
                  <p className="text-gray-400">3D Model Viewer</p>
                  <p className="text-sm text-gray-500 mt-2">Interactive 3D artifact model</p>
                  <button className="mt-4 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg font-semibold text-white flex items-center gap-2 mx-auto">
                    <Play className="w-5 h-5" />
                    Start AR View
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{selectedArtifact.name}</h3>
                  <p className="text-gray-400">{selectedArtifact.origin} • {selectedArtifact.era}</p>
                </div>

                <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-2">Description</p>
                  <p className="text-gray-300">{selectedArtifact.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Date</p>
                    <p className="font-semibold">{selectedArtifact.date}</p>
                  </div>
                  <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Material</p>
                    <p className="font-semibold">{selectedArtifact.material}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 px-4 py-3 bg-amber-500/20 border border-amber-500/40 rounded-lg text-amber-400 flex items-center justify-center gap-2 hover:bg-amber-500/30 transition-colors">
                    <Eye className="w-5 h-5" />
                    360° View
                  </button>
                  <button className="flex-1 px-4 py-3 bg-blue-500/20 border border-blue-500/40 rounded-lg text-blue-400 flex items-center justify-center gap-2 hover:bg-blue-500/30 transition-colors">
                    <BookOpen className="w-5 h-5" />
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Era Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-amber-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-amber-400">Collection by Era</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={eraData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #f59e0b' }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </main>
    </div>
  )
}

export default App
