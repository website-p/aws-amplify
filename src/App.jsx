import React, { useState, useEffect } from 'react'

const App = () => {
  const [randomNumber, setRandomNumber] = useState(42)
  const [randomColor, setRandomColor] = useState("bg-red-500")
  const [randomDestiny, setRandomDestiny] = useState("Eat pizza")
  const [clickCount, setClickCount] = useState(0)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [randomJoke, setRandomJoke] = useState("")
  const [weather, setWeather] = useState("☀️ Sunny")
  const [stockPrice, setStockPrice] = useState(420.69)

  const randomFacts = [
    "🍕 Pineapple on pizza was invented in Canada",
    "🐙 Octopuses have three hearts",
    "🍌 Bananas are berries, but strawberries aren't",
    "🦄 The unicorn is Scotland's national animal",
    "🌊 94% of life on Earth is aquatic",
    "🐪 Camels have three eyelids",
    "🎵 'Happy Birthday' is copyrighted until 2030",
    "🦷 You can't lick your own elbow",
    "🐄 Cows have best friends and get stressed when separated",
    "🍄 The world's largest living organism is a fungus",
    "🐬 Dolphins have names for each other",
    "🍪 The average person eats 35,000 cookies in their lifetime"
  ]

  const randomColors = [
    "bg-red-500", "bg-blue-500", "bg-green-500", "bg-purple-500",
    "bg-pink-500", "bg-yellow-500", "bg-indigo-500", "bg-orange-500",
    "bg-cyan-500", "bg-emerald-500", "bg-fuchsia-500", "bg-rose-500"
  ]

  const randomEmojis = ["🚀", "⚡", "💎", "🎯", "🔥", "✨", "⭐", "🌈", "🎪", "🎭", "🎨", "🎰"]

  const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "What do you call a fake noodle? An impasta!",
    "Why did the scarecrow win an award? He was outstanding in his field!",
    "I told my wife she was drawing her eyebrows too high. She looked surprised.",
    "What do you call a fish with no eyes? A fsh!",
    "Why don't eggs tell jokes? They'd crack each other up!"
  ]

  const weatherOptions = ["☀️ Sunny", "🌧️ Rainy", "⛈️ Stormy", "❄️ Snowy", "🌈 Rainbow", "🌪️ Tornado", "☁️ Cloudy", "🔥 Heatwave"]
  const products = ["🍕 Pizza", "🍔 Burger", "🌮 Taco", "🥗 Salad", "🍣 Sushi", "🍜 Ramen", "🥨 Pretzel", "🍦 Ice Cream"]

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleRandomize = () => {
    setRandomNumber(Math.floor(Math.random() * 9999999))
    setRandomColor(randomColors[Math.floor(Math.random() * randomColors.length)])
    setRandomDestiny(["Eat pizza", "Take nap", "Do nothing", "Be awesome", "Dance now", "Learn React", "Pet a cat", "Drink water"][Math.floor(Math.random() * 8)])
    setRandomJoke(jokes[Math.floor(Math.random() * jokes.length)])
    setWeather(weatherOptions[Math.floor(Math.random() * weatherOptions.length)])
    setStockPrice((Math.random() * 1000).toFixed(2))
    setClickCount(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: 0.3
            }}
          >
            {randomEmojis[i % randomEmojis.length]}
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="bg-black/50 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500 animate-pulse">
              🤪 RandomStuff™ Ultra Deluxe 🤪
            </h1>
            <div className="space-x-3">
              <button onClick={handleRandomize} className="px-5 py-2 bg-gradient-to-r from-yellow-500 to-pink-500 hover:from-yellow-600 hover:to-pink-600 rounded-lg transition text-white font-semibold shadow-lg">
                🎲 RANDOMIZE ALL
              </button>
              <button className="px-5 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition text-white">
                📊 Stats: {clickCount}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Live Stats Bar */}
      <div className="bg-black/30 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="text-white">
              <span className="text-purple-300">⏰ Time:</span> {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-white">
              <span className="text-purple-300">🎲 Randomness:</span> {Math.floor(Math.random() * 100)}%
            </div>
            <div className="text-white">
              <span className="text-purple-300">💎 Chaos Level:</span> ∞
            </div>
            <div className="text-white">
              <span className="text-purple-300">🚀 Speed:</span> FAST AF
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section with Counter */}
      <section className="relative overflow-hidden py-16">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block mb-6 text-8xl animate-bounce">🎲</div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Random Stuff Generator
          </h2>
          <p className="text-xl text-purple-200 mb-4">
            🔥 {Math.floor(Math.random() * 1000)} people are currently wasting time here 🔥
          </p>
          <button 
            onClick={handleRandomize}
            className="px-10 py-5 bg-white text-purple-900 font-bold rounded-full text-xl hover:scale-110 transition transform shadow-2xl mb-8"
          >
            🎲 MAKE MORE RANDOM STUFF 🎲
          </button>
          
          {/* Randomness Indicator */}
          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`w-12 h-2 rounded-full ${randomColors[i % randomColors.length]} animate-pulse`}></div>
            ))}
          </div>
        </div>
      </section>

      {/* Random Facts Grid - NOW BIGGER */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-4xl font-bold text-white mb-8 text-center">
          🤯 {randomFacts.length} Random Facts You Never Asked For
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {randomFacts.map((fact, index) => (
            <div key={index} className={`${randomColors[index % randomColors.length]} bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition transform cursor-pointer border border-white/20 group`}>
              <div className="text-5xl mb-3 group-hover:rotate-12 transition">{randomEmojis[index % randomEmojis.length]}</div>
              <p className="text-white text-base">{fact}</p>
              <div className="mt-3 text-xs text-purple-300">👍 {Math.floor(Math.random() * 999)} likes</div>
            </div>
          ))}
        </div>
      </section>

      {/* Random Generators Row */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Random Number Generator */}
          <div className="bg-gradient-to-br from-pink-600 to-orange-600 rounded-3xl p-6 text-center text-white hover:scale-105 transition">
            <div className="text-6xl mb-3">🎲</div>
            <h4 className="text-xl font-bold mb-3">Random Number</h4>
            <div className="text-4xl font-bold mb-4 font-mono">{randomNumber.toLocaleString()}</div>
            <button onClick={handleRandomize} className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30">Generate New</button>
          </div>
          
          {/* Random Color Generator */}
          <div className="bg-gradient-to-br from-green-600 to-teal-600 rounded-3xl p-6 text-center text-white hover:scale-105 transition">
            <div className="text-6xl mb-3">🎨</div>
            <h4 className="text-xl font-bold mb-3">Random Color</h4>
            <div className={`w-full h-24 rounded-lg ${randomColor} mb-4 shadow-lg`}></div>
            <button onClick={handleRandomize} className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30">Pick Color</button>
          </div>
          
          {/* Destiny Generator */}
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl p-6 text-center text-white hover:scale-105 transition">
            <div className="text-6xl mb-3">🔮</div>
            <h4 className="text-xl font-bold mb-3">Your Destiny</h4>
            <p className="text-xl mb-4 font-bold">{randomDestiny}</p>
            <button onClick={handleRandomize} className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30">Change Fate</button>
          </div>

          {/* Stock Market Simulator */}
          <div className="bg-gradient-to-br from-yellow-600 to-red-600 rounded-3xl p-6 text-center text-white hover:scale-105 transition">
            <div className="text-6xl mb-3">📈</div>
            <h4 className="text-xl font-bold mb-3">Random Stock</h4>
            <div className="text-3xl font-bold mb-2">${stockPrice}</div>
            <div className={`text-sm ${Math.random() > 0.5 ? 'text-green-300' : 'text-red-300'} mb-3`}>
              {Math.random() > 0.5 ? '▲ +' : '▼ '}{(Math.random() * 10).toFixed(2)}%
            </div>
            <button onClick={handleRandomize} className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30">Buy/HODL</button>
          </div>
        </div>
      </section>

      {/* Joke & Weather Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Random Joke */}
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8">
            <div className="flex items-start gap-4">
              <div className="text-7xl">😄</div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-3">Random Joke of the Second</h4>
                <p className="text-white text-xl mb-4">{randomJoke || jokes[0]}</p>
                <button onClick={handleRandomize} className="px-5 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30">Another Joke ➡️</button>
              </div>
            </div>
          </div>

          {/* Weather Report */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl p-8">
            <div className="flex items-start gap-4">
              <div className="text-7xl">{weather.split(' ')[0]}</div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-3">Current Weather</h4>
                <p className="text-white text-xl mb-2">{weather}</p>
                <p className="text-white/80 text-sm">Temperature: {(Math.random() * 50 - 10).toFixed(1)}°C</p>
                <button onClick={handleRandomize} className="mt-4 px-5 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30">Change Weather 🔄</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shopping Cart Simulator */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8">
          <h3 className="text-3xl font-bold text-white mb-6 text-center">
            🛒 Random Shopping Cart 🛒
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {products.map((product, i) => (
              <div key={i} className="text-center cursor-pointer hover:scale-110 transition">
                <div className="text-6xl mb-2">{product.split(' ')[0]}</div>
                <div className="text-white text-sm">{product}</div>
                <div className="text-yellow-400 text-xs">${(Math.random() * 30).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-full text-white font-bold hover:scale-105 transition">
              🛍️ Buy Random Stuff (${(Math.random() * 500).toFixed(2)})
            </button>
          </div>
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-white mb-8 text-center">
          🏆 Achievements Unlocked 🏆
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Time Waster", "Click Master", "Random Lord", "Chaos Bringer", "Destiny Seeker", "Joke Enjoyer", "Color Wizard", "Speed Demon"].map((achievement, i) => (
            <div key={i} className="bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 rounded-2xl p-4 text-center text-white hover:scale-105 transition cursor-pointer">
              <div className="text-4xl mb-2">🏅</div>
              <div className="font-bold">{achievement}</div>
              <div className="text-xs opacity-75">Level {Math.floor(Math.random() * 10)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer with MORE random stuff */}
      <footer className="bg-black/50 backdrop-blur-md mt-20 py-10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center gap-4 mb-6 flex-wrap">
            <span className="text-purple-300">⚡ Powered by Pure Chaos</span>
            <span className="text-purple-300">🎲 Randomness Certified</span>
            <span className="text-purple-300">🚀 No Refunds Available</span>
            <span className="text-purple-300">💩 100% Organic Nonsense</span>
          </div>
          
          <p className="text-purple-200 mb-3 text-lg">
            🎉 You've generated {clickCount} random things! Keep going! 🎉
          </p>
          
          <div className="flex justify-center gap-4 mb-6">
            <div className="px-4 py-2 bg-white/10 rounded-full text-white text-sm">
              📊 Randomness Level: {Math.min(clickCount * 2, 100)}%
            </div>
            <div className="px-4 py-2 bg-white/10 rounded-full text-white text-sm">
              💎 Chaos Index: {Math.floor(Math.random() * 9000 + 1000)}
            </div>
          </div>

          <div className="flex justify-center gap-3 flex-wrap mb-6">
            {["😀", "🎉", "🚀", "💩", "🦄", "🍕", "🐙", "🍌", "🔥", "⚡", "💎", "🎯"].map((emoji, i) => (
              <span key={i} className="text-3xl hover:scale-150 transition transform cursor-pointer inline-block animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
                {emoji}
              </span>
            ))}
          </div>
          
          <p className="text-sm text-purple-300">
            Built with ⚡ Tailwind CSS & Absolute Madness • Last randomized: {currentTime.toLocaleTimeString()}
          </p>
          <p className="text-xs text-purple-400 mt-2">
            Warning: This website may cause spontaneous dancing, random laughter, and excessive clicking.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App