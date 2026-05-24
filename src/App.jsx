import React from 'react'

const App = () => {
  const randomFacts = [
    "🍕 Pineapple on pizza was invented in Canada",
    "🐙 Octopuses have three hearts",
    "🍌 Bananas are berries, but strawberries aren't",
    "🦄 The unicorn is Scotland's national animal",
    "🌊 94% of life on Earth is aquatic",
    "🐪 Camels have three eyelids",
    "🎵 'Happy Birthday' is copyrighted until 2030",
    "🦷 You can't lick your own elbow"
  ]

  const randomColors = [
    "bg-red-500", "bg-blue-500", "bg-green-500", "bg-purple-500",
    "bg-pink-500", "bg-yellow-500", "bg-indigo-500", "bg-orange-500"
  ]

  const randomEmojis = ["🚀", "⚡", "💎", "🎯", "🔥", "✨", "⭐", "🌈"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
              RandomStuff™
            </h1>
            <div className="space-x-4">
              <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition text-white">
                ✨ Magic
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-pink-500 hover:from-yellow-600 hover:to-pink-600 rounded-lg transition text-white font-semibold">
                🚀 Go Fast
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 text-7xl animate-bounce">🎲</div>
          <div className="absolute bottom-20 right-20 text-7xl animate-ping">🎰</div>
          <div className="absolute top-40 right-1/4 text-6xl animate-spin">🌀</div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-6xl md:text-7xl font-bold mb-6 text-white animate-pulse">
            Random Stuff Generator
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Because who needs order when you can have CHAOS? 🤪
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-8 py-4 bg-white text-purple-900 font-bold rounded-full text-lg hover:scale-105 transition transform shadow-2xl"
          >
            🎲 RANDOMIZE EVERYTHING 🎲
          </button>
        </div>
      </section>

      {/* Random Facts Grid */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-white mb-8 text-center">
          🤯 Random Facts You Didn't Ask For
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {randomFacts.map((fact, index) => (
            <div key={index} className={`${randomColors[index % randomColors.length]} bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition transform cursor-pointer border border-white/20`}>
              <div className="text-4xl mb-3">{randomEmojis[index % randomEmojis.length]}</div>
              <p className="text-white text-lg">{fact}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Random Counter */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            ⏰ Time Waster Counter
          </h3>
          <div className="text-7xl font-mono font-bold text-yellow-400 mb-4">
            {Math.floor(Math.random() * 9999999)}
          </div>
          <p className="text-purple-200">Seconds wasted on random stuff (probably)</p>
          <div className="mt-6 flex justify-center gap-4">
            <div className="px-6 py-3 bg-red-500/30 rounded-full text-white">🔥 {Math.floor(Math.random() * 100)}% Random</div>
            <div className="px-6 py-3 bg-blue-500/30 rounded-full text-white">⭐ {Math.floor(Math.random() * 100)}% Awesome</div>
            <div className="px-6 py-3 bg-green-500/30 rounded-full text-white">🚀 {Math.floor(Math.random() * 100)}% Fast</div>
          </div>
        </div>
      </section>

      {/* Random Image/Color Generator */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-pink-500 to-orange-500 rounded-3xl p-8 text-center text-white">
            <div className="text-8xl mb-4">🎨</div>
            <h4 className="text-2xl font-bold mb-2">Random Color</h4>
            <div className={`w-full h-32 rounded-lg ${randomColors[Math.floor(Math.random() * randomColors.length)]} mb-4`}></div>
            <button className="px-4 py-2 bg-white/20 rounded-lg">Generate</button>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-3xl p-8 text-center text-white">
            <div className="text-8xl mb-4">🎲</div>
            <h4 className="text-2xl font-bold mb-2">Random Number</h4>
            <div className="text-5xl font-bold mb-4">{Math.floor(Math.random() * 1000000)}</div>
            <button className="px-4 py-2 bg-white/20 rounded-lg">Roll Again</button>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-indigo-500 rounded-3xl p-8 text-center text-white">
            <div className="text-8xl mb-4">🔮</div>
            <h4 className="text-2xl font-bold mb-2">Your Random Destiny</h4>
            <p className="text-lg mb-4">"{["Eat pizza", "Take nap", "Do nothing", "Be awesome", "Dance now"][Math.floor(Math.random() * 5)]}"</p>
            <button className="px-4 py-2 bg-white/20 rounded-lg">Change Fate</button>
          </div>
        </div>
      </section>

      {/* Footer with random quotes */}
      <footer className="bg-black/50 backdrop-blur-md mt-20 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-purple-200 mb-2">
            💩 This website contains 100% random stuff - No refunds! 💩
          </p>
          <p className="text-sm text-purple-300">
            Built with ⚡ Tailwind CSS • Randomness Level: {Math.floor(Math.random() * 100)}% • Last randomized: just now
          </p>
          <div className="flex justify-center gap-2 mt-4">
            {["😀", "🎉", "🚀", "💩", "🦄", "🍕"].map((emoji, i) => (
              <span key={i} className="text-2xl hover:scale-125 transition transform cursor-pointer">
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App