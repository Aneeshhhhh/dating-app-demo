import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'

const Signup = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    age: '',
    personality: [],
    hobbies: [],
    relationshipType: '',
  })

  const personalityOptions = [
    'Outgoing', 'Travelling', 'Shy', 'Nerd', 'Gym rat', 
    'Creative', 'Adventurous', 'Homebody', 'Social butterfly'
  ]

  const hobbyOptions = [
    'Reading', 'Gaming', 'Cooking', 'Photography', 'Music',
    'Dancing', 'Hiking', 'Art', 'Movies', 'Sports', 'Yoga', 'Travel'
  ]

  const relationshipTypes = [
    'Long-term', 'Short-term', 'Not decided', 'Online', 'Offline', 'Long-distance'
  ]

  const handlePersonalityToggle = (option) => {
    setFormData(prev => ({
      ...prev,
      personality: prev.personality.includes(option)
        ? prev.personality.filter(p => p !== option)
        : [...prev.personality, option]
    }))
  }

  const handleHobbyToggle = (hobby) => {
    setFormData(prev => ({
      ...prev,
      hobbies: prev.hobbies.includes(hobby)
        ? prev.hobbies.filter(h => h !== hobby)
        : [...prev.hobbies, hobby]
    }))
  }

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      navigate('/transition')
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.location && formData.age
      case 2:
        return formData.personality.length > 0
      case 3:
        return formData.hobbies.length > 0
      case 4:
        return formData.relationshipType !== ''
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 py-8">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-sm">
        <div className="card-glass rounded-2xl p-6 animate-card-breathe">
          {/* Step Indicator */}
          <div className="flex justify-center mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-medium transition-all duration-700 ${
                    s === step
                      ? 'bg-pink-accent/12 text-pink-accent border border-pink-accent/25'
                      : 'bg-purple-card/15 text-text-subtle border border-purple-card/15 opacity-80'
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className="w-7 h-px bg-purple-card/15"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div className="text-center mb-10">
                <h2 className="text-xl font-light text-white">Basic Info</h2>
                <div className="mt-3 h-px w-10 mx-auto bg-purple-card/20" />
              </div>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-purple-card/40 text-white placeholder-text-subtle rounded-xl px-4 py-3.5 focus:outline-none focus:border focus:border-pink-accent/30 transition-all duration-500 border border-purple-card/20"
              />
              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-purple-card/40 text-white placeholder-text-subtle rounded-xl px-4 py-3.5 focus:outline-none focus:border focus:border-pink-accent/30 transition-all duration-500 border border-purple-card/20"
              />
              <input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full bg-purple-card/40 text-white placeholder-text-subtle rounded-xl px-4 py-3.5 focus:outline-none focus:border focus:border-pink-accent/30 transition-all duration-500 border border-purple-card/20"
              />
            </div>
          )}

          {/* Step 2: Personality Preferences */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="text-center mb-10">
                <h2 className="text-xl font-light text-white">Partner Personality</h2>
                <div className="mt-3 h-px w-10 mx-auto bg-purple-card/20" />
              </div>
              <div className="flex flex-wrap gap-2.5">
                {personalityOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => handlePersonalityToggle(option)}
                    className={`px-4 py-2 rounded-xl text-sm font-normal transition-all duration-500 button-subtle border ${
                      formData.personality.includes(option)
                        ? 'selected-accent text-white'
                        : 'pill-muted text-text-muted hover:bg-purple-card/35'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Hobbies */}
          {step === 3 && (
            <div className="animate-fade-in">
              <div className="text-center mb-10">
                <h2 className="text-xl font-light text-white">Mutual Hobbies</h2>
                <div className="mt-3 h-px w-10 mx-auto bg-purple-card/20" />
              </div>
              <div className="flex flex-wrap gap-2.5">
                {hobbyOptions.map((hobby) => (
                  <button
                    key={hobby}
                    onClick={() => handleHobbyToggle(hobby)}
                    className={`px-4 py-2 rounded-xl text-sm font-normal transition-all duration-500 button-subtle border ${
                      formData.hobbies.includes(hobby)
                        ? 'selected-accent text-white'
                        : 'pill-muted text-text-muted hover:bg-purple-card/35'
                    }`}
                  >
                    {hobby}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Relationship Type */}
          {step === 4 && (
            <div className="animate-fade-in">
              <div className="text-center mb-10">
                <h2 className="text-xl font-light text-white">Relationship Type</h2>
                <div className="mt-3 h-px w-10 mx-auto bg-purple-card/20" />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {relationshipTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFormData({ ...formData, relationshipType: type })}
                    className={`px-4 py-3 rounded-xl text-sm font-normal transition-all duration-500 button-subtle border ${
                      formData.relationshipType === type
                        ? 'selected-accent text-white'
                        : 'pill-muted text-text-muted hover:bg-purple-card/35'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-10">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 bg-purple-card/30 text-text-muted font-medium py-3.5 px-6 rounded-xl hover:bg-purple-card/35 transition-all duration-500 button-subtle border border-purple-card/12"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`flex-1 font-medium py-3.5 px-6 rounded-xl transition-all duration-500 button-subtle ${
                canProceed()
                  ? 'button-accent text-white'
                  : 'bg-purple-card/20 text-text-subtle cursor-not-allowed border border-purple-card/10'
              }`}
            >
              {step === 4 ? 'Ready to Explore' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
