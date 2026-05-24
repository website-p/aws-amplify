import React, { useState, useEffect } from 'react'

const App = () => {
  const [displayText, setDisplayText] = useState('')
  const [command, setCommand] = useState('')
  const [output, setOutput] = useState([])
  const [glitch, setGlitch] = useState(false)
  const [matrixRain, setMatrixRain] = useState([])
  const [currentTime, setCurrentTime] = useState('')
  const [visitorCount, setVisitorCount] = useState(1337)

  const fullText = '>_ SYSTEM_ACCESS: GRANTED // HACKER: ACTIVE // TARGET: PORTFOLIO'
  
  // Matrix Rain Effect
  useEffect(() => {
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01'
    const columns = 50
    const drops = []
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100
    }
    
    const interval = setInterval(() => {
      const newRain = []
      for (let i = 0; i < columns; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        drops[i] += 0.5
        if (drops[i] > 100) drops[i] = -10
        newRain.push({ char, pos: drops[i], col: i * 20 })
      }
      setMatrixRain(newRain)
    }, 50)
    
    return () => clearInterval(interval)
  }, [])

  // Typing Effect
  useEffect(() => {
    let i = 0
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(typing)
      }
    }, 50)
    return () => clearInterval(typing)
  }, [])

  // Clock
  useEffect(() => {
    const updateClock = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }))
    }
    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  // Glitch Effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 100)
    }, 3000)
    return () => clearInterval(glitchInterval)
  }, [])

  const commands = {
    help: () => [
      'Available commands:',
      '  help     - Show this message',
      '  skills   - Display hacking skills',
      '  projects - Show recent projects',
      '  contact  - Get contact info',
      '  clear    - Clear terminal',
      '  whoami   - About the hacker',
      '  exploit  - Run a random exploit',
      '  status   - System status',
      '  matrix   - Matrix mode 🟢',
    ],
    skills: () => [
      '⚡ CORE COMPETENCIES:',
      '  > Penetration Testing    ████████████ 100%',
      '  > Reverse Engineering    ███████████░ 95%',
      '  > Network Security       ████████████ 100%',
      '  > Cryptography          ██████████░░ 85%',
      '  > Web Exploitation      ████████████ 100%',
      '  > Malware Analysis      ███████████░ 92%',
      '  > Social Engineering    ████████████ 98%',
      '',
      '🛠️ TOOLS MASTERY:',
      '  > Metasploit, Burp Suite, Wireshark',
      '  > Nmap, John the Ripper, Hydra',
      '  > IDA Pro, Ghidra, OllyDbg',
      '  > Python, C++, Assembly, Bash',
    ],
    projects: () => [
      '🔓 RECENT OPERATIONS:',
      '',
      '  [2024] Zero-Day Exploit - Fortune 500 Company',
      '    > Successfully identified and patched RCE vulnerability',
      '    > Bounty: $50,000',
      '',
      '  [2023] Blockchain Security Audit',
      '    > Discovered critical smart contract vulnerability',
      '    > Secured $10M in assets',
      '',
      '  [2023] Red Team Operation - Government Agency',
      '    > Achieved full domain compromise in 48 hours',
      '    > Delivered comprehensive security report',
      '',
      '  [2022] Malware Reverse Engineering',
      '    > Analyzed state-sponsored APT malware',
      '    > Created detection signatures',
    ],
    contact: () => [
      '📡 SECURE COMMUNICATION CHANNELS:',
      '',
      '  > PGP Key: 0xDEADBEEF1337',
      '  > Signal: +1 (555) HACK-ERS',
      '  > Session: 05a7b3c9d2e1f4a8b6c7d9e0f1a2b3c4',
      '  > Matrix: @hacker:matrix.org',
      '  > GitHub: /anonymous-h4x0r',
      '',
      '⚠️ "Use encrypted channels only. Stay anonymous."',
    ],
    whoami: () => [
      '👤 PROFILE:',
      '',
      '  Alias: 0x5H4D0W // The Ghost',
      '  Role: Senior Security Researcher',
      '  Location: 🌐 Anonymous',
      '  Mission: Making the internet safer, one exploit at a time',
      '',
      '  "I don\'t break systems, I break bad security"',
      '  Experience: 10+ years in cybersecurity',
      '  Certifications: OSCP, OSWE, CISSP',
    ],
    exploit: () => [
      '🚨 EXPLOIT EXECUTED:',
      `  > Target: ${['NSA Server', 'Dark Web Node', 'Government DB', 'Bank Mainframe', 'Satellite Uplink'][Math.floor(Math.random() * 5)]}`,
      `  > Payload: ${['Reverse Shell', 'Privilege Escalation', 'SQL Injection', 'Buffer Overflow', 'Zero-Day'][Math.floor(Math.random() * 5)]}`,
      '  > Status: SUCCESS ✅',
      `  > Access Level: ${['ROOT', 'ADMIN', 'SYSTEM', 'GOD MODE'][Math.floor(Math.random() * 4)]}`,
      `  > Data Exfiltrated: ${Math.floor(Math.random() * 1000)}GB`,
      '',
      '  > Covering tracks... DONE',
      '  > Deleting logs... DONE',
      '  > Closing backdoor... FAILED (kept for persistence)',
    ],
    status: () => [
      '🖥️ SYSTEM STATUS:',
      `  > Uptime: ${Math.floor(Math.random() * 999)} days, ${Math.floor(Math.random() * 24)} hours`,
      '  > Load Average: 0.01, 0.05, 0.08',
      '  > Memory Usage: 1337MB / 8192MB',
      '  > Network: TOR connection active 🟢',
      '  > VPN: Multi-hop active 🟢',
      '  > Firewall: Stealth mode 🟢',
      '  > IDS/IPS: Bypassed 🟢',
      '  > Current IP: 127.0.0.1 (localhost - safe)',
    ],
    matrix: () => [
      '🟢 MATRIX MODE ACTIVATED',
      'Wake up, Neo...',
      'Follow the white rabbit.',
      'Knock, knock, Neo.',
      '',
      '[Matrix code raining in background]',
    ],
  }

  const handleCommand = (e) => {
    e.preventDefault()
    if (!command.trim()) return

    const cmd = command.toLowerCase().trim()
    let response = []
    
    if (commands[cmd]) {
      response = commands[cmd]()
    } else if (cmd === 'clear') {
      setOutput([])
      setCommand('')
      return
    } else {
      response = [`Command not found: ${cmd}. Type 'help' for available commands.`]
    }
    
    setOutput([...output, { type: 'input', text: `> ${command}` }, { type: 'output', text: response }])
    setCommand('')
  }

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Matrix Rain Background */}
      <div className="fixed inset-0 pointer-events-none">
        {matrixRain.map((drop, i) => (
          <div
            key={i}
            className="absolute text-green-500 font-mono text-sm opacity-30"
            style={{ top: `${drop.pos}%`, left: `${drop.col}px` }}
          >
            {drop.char}
          </div>
        ))}
      </div>

      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-green-500/5 to-transparent animate-scan"></div>

      {/* Glitch Overlay */}
      {glitch && (
        <div className="fixed inset-0 pointer-events-none bg-green-500/10 mix-blend-difference animate-glitch"></div>
      )}

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-6">
        {/* Header with HUD */}
        <div className="border border-green-500/30 bg-black/90 rounded-lg p-4 mb-6 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,0,0.1)]">
          <div className="flex justify-between items-center flex-wrap gap-4 text-green-500 font-mono text-sm">
            <div className="flex gap-4">
              <span className="text-green-400">┌─[</span>
              <span className="text-red-500">root@h4x0r</span>
              <span className="text-green-400">]─[</span>
              <span className="text-blue-400">~/portfolio</span>
              <span className="text-green-400">]</span>
            </div>
            <div className="flex gap-4">
              <span className="text-yellow-400">⚡ {visitorCount} visitors</span>
              <span className="text-cyan-400">🕒 {currentTime} UTC</span>
              <span className="text-green-400 animate-pulse">● ONLINE</span>
            </div>
          </div>
        </div>

        {/* Main Terminal Window */}
        <div className="border border-green-500/30 bg-black/90 rounded-lg backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,0,0.2)] overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-black/80 border-b border-green-500/30 px-4 py-2 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="flex-1 text-center text-green-500 font-mono text-sm">root@h4x0r:~/portfolio</div>
            <div className="text-green-500 text-xs">[HACK THE PLANET]</div>
          </div>

          {/* ASCII Art Banner */}
          <div className="p-6 border-b border-green-500/30">
            <pre className={`text-green-500 font-mono text-xs sm:text-sm overflow-x-auto ${glitch ? 'animate-glitch-text' : ''}`}>
{`
╔═══════════════════════════════════════════════════════════════════╗
║                                                                   ║
║    ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗               ║
║    ██║  ██║██╔══██╗██╔════╝██║  ██║██╔════╝██╔══██╗              ║
║    ███████║███████║██║     ███████║█████╗  ██████╔╝              ║
║    ██╔══██║██╔══██║██║     ██╔══██║██╔══╝  ██╔══██╗              ║
║    ██║  ██║██║  ██║╚██████╗██║  ██║███████╗██║  ██║              ║
║    ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝              ║
║                                                                   ║
║    ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗             ║
║    ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗            ║
║    ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║            ║
║    ██╔══██╗██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║            ║
║    ██████╔╝╚██████╔╝██║  ██║   ██║   ███████╗╚██████╔╝            ║
║    ╚═════╝  ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚══════╝ ╚═════╝             ║
║                                                                   ║
╚═══════════════════════════════════════════════════════════════════╝
`}
            </pre>
            <div className="mt-4 text-green-500 font-mono text-sm">
              {displayText}
              <span className="animate-blink">_</span>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="p-6 font-mono text-sm h-[400px] overflow-y-auto custom-scrollbar">
            {output.map((line, idx) => (
              <div key={idx} className="mb-2">
                {line.type === 'input' ? (
                  <div className="text-yellow-400">{line.text}</div>
                ) : (
                  <div className="text-green-400 ml-4">
                    {line.text.map((textLine, i) => (
                      <div key={i} className="mb-1">{textLine}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* Current Input Line */}
            <form onSubmit={handleCommand} className="mt-4 flex items-center">
              <span className="text-green-500 mr-2">└─[$]</span>
              <span className="text-blue-400 mr-2">~/portfolio&gt;</span>
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                className="flex-1 bg-transparent outline-none text-green-400 font-mono"
                autoFocus
                spellCheck="false"
              />
            </form>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-6 border border-green-500/30 bg-black/90 rounded-lg p-4 backdrop-blur-sm">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-green-500 font-mono text-xs">
            <div>
              <span className="text-gray-500">ENCRYPTION:</span>
              <span className="ml-2 text-green-400">AES-256 🟢</span>
            </div>
            <div>
              <span className="text-gray-500">TOR STATUS:</span>
              <span className="ml-2 text-green-400">CONNECTED 🟢</span>
            </div>
            <div>
              <span className="text-gray-500">FIREWALL:</span>
              <span className="ml-2 text-green-400">ACTIVE 🟢</span>
            </div>
            <div>
              <span className="text-gray-500">INTRUSIONS:</span>
              <span className="ml-2 text-yellow-400">0 DETECTED</span>
            </div>
            <div>
              <span className="text-gray-500">BACKDOORS:</span>
              <span className="ml-2 text-red-400">3 ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-green-500/50 font-mono text-xs">
          <p>⚠️ FOR EDUCATIONAL PURPOSES ONLY ⚠️</p>
          <p className="mt-1">Type 'help' to see available commands | Stay anonymous, stay safe</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        
        @keyframes glitch-text {
          0% { text-shadow: -2px 0 red, 2px 0 blue; }
          50% { text-shadow: 2px 0 red, -2px 0 blue; }
          100% { text-shadow: -2px 0 red, 2px 0 blue; }
        }
        
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        
        .animate-scan {
          animation: scan 8s linear infinite;
        }
        
        .animate-glitch {
          animation: glitch 0.1s linear infinite;
        }
        
        .animate-glitch-text {
          animation: glitch-text 0.1s linear infinite;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #000;
          border-left: 1px solid rgba(0, 255, 0, 0.3);
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 0, 0.5);
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 0, 0.8);
        }
      `}</style>
    </div>
  )
}

export default App