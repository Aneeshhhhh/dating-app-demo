import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'

const Match = () => {
  const navigate = useNavigate()
  const [heartsMerged, setHeartsMerged] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeartsMerged(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  // Dummy matched user data
  const matchedUser = {
    name: 'Alex',
    age: 28,
    location: 'New York',
    personality: ['Outgoing', 'Travelling', 'Creative'],
    hobbies: ['Photography', 'Travel', 'Music'],
    relationshipType: 'Long-term',
    bio: 'Love exploring new places and capturing moments through photography. Always up for an adventure!',
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 py-8">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-sm">
        {!heartsMerged ? (
          <div className="flex justify-center items-center space-x-8">
            <div className="text-5xl animate-merge-hearts" style={{ opacity: 0.3 }}>❤️</div>
            <div className="text-5xl animate-merge-hearts-right" style={{ opacity: 0.3 }}>❤️</div>
          </div>
        ) : (
          <div className="card-glass rounded-2xl p-6 animate-fade-in-slow animate-card-breathe">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4" style={{ opacity: 0.5 }}>💕</div>
              <h2 className="text-2xl font-light text-white mb-2">It's a Match</h2>
              <p className="text-text-muted text-sm">You and {matchedUser.name} liked each other</p>
            </div>

            <div className="bg-purple-card/30 rounded-xl p-6 mb-6 border border-purple-card/20">
              <div className="text-center mb-5">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-accent/20 to-purple-muted/40 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl border border-pink-accent/20">
                  {matchedUser.name[0]}
                </div>
                <h3 className="text-xl font-light text-white mb-1">{matchedUser.name}, {matchedUser.age}</h3>
                <p className="text-text-muted text-sm">{matchedUser.location}</p>
              </div>

              <p className="text-text-muted text-sm mb-5 text-center leading-relaxed">{matchedUser.bio}</p>

              <div className="mb-5">
                <p className="text-text-subtle text-xs font-medium mb-3 text-center">Aligned Interests</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {matchedUser.personality.slice(0, 3).map((p) => (
                    <span
                      key={p}
                      className="px-3 py-1 bg-pink-accent/10 text-pink-accent rounded-lg text-xs border border-pink-accent/20"
                    >
                      {p}
                    </span>
                  ))}
                  {matchedUser.hobbies.slice(0, 2).map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 bg-purple-card/40 text-text-muted rounded-lg text-xs border border-purple-card/30"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-center pt-4 border-t border-purple-card/20">
                <p className="text-text-subtle text-xs mb-1">Relationship Intent</p>
                <p className="text-white font-light">{matchedUser.relationshipType}</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/chat')}
              className="w-full button-accent text-white font-medium py-4 px-6 rounded-xl button-subtle"
            >
              Open Chat
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Match
