"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
// import { Input } from "@/components/ui/input" // Removed import

interface Command {
  input: string
  output: string[]
}

export default function TerminalPortfolio() {
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<Command[]>([])
  const [currentPath, setCurrentPath] = useState("~")
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  const commands = {
    help: [
      "Available commands:",
      "",
      "  about      - Learn about me",
      "  skills     - View my technical skills",
      "  projects   - See my projects",
      "  experience - View work experience",
      "  contact    - Get my contact information",
      "  clear      - Clear the terminal",
      "  whoami     - Display current user",
      "  ls         - List directory contents",
      "  cat        - Display file contents",
      "",
    ],
    about: [
      "Ayush Kumar Mandal - Full Stack Developer",
      "",
      "┌────────────────────────────────────────────────┐",
      "│  👨‍💻 Passionate software developer with         │",
      "│     experience building responsive and          │",
      "│     intelligent web applications                │",
      "│                                                │",
      "│  🎯 Skilled in React, TypeScript, Node.js,      │",
      "│     Python, and Pandas                         │",
      "│                                                │",
      "│  📚 B.Tech CSE (AI & ML) student at NST-ADYPU   │",
      "│                                                │",
      "│  🌱 Always learning and exploring new tools,    │",
      "│     frameworks, and AI innovations              │",
      "└────────────────────────────────────────────────┘",
      "",
    ],
    skills: [
      "Technical Skills:",
      "",
      "Languages & Tools:",
      "  ├── Python               ██████████   90%",
      "  ├── HTML                 ███████████  95%",
      "  ├── CSS                  ██████████   90%",
      "  ├── JavaScript           █████████    85%",
      "  ├── TypeScript           ██████       65%",
      "  ├── SQL                  ███          20%",
      "",
      "Libraries & Frameworks:",
      "  ├── React                ████████     80%",
      "  ├── Pandas               █████        45%",
      "  ├── Tailwind CSS         ██████████   90%",
      "  └── Wix                  ███████      70%",
      "",
      "Deployment & DevOps:",
      "  ├── Vercel               ███████████  90%",
      "  ├── GitHub Actions       ██████       70%",
      "  └── Git                  █████████    85%",
      "",
    ],
    
    projects: [
      "Projects:",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ 📌 Sports Club Management System                    │",
      "│ ────────────────────────────────────────────────── │",
      "│ A dynamic platform for club sign-up/login,         │",
      "│ announcements, fixtures, and team info.            │",
      "│                                                    │",
      "│ 💻 Tech Stack: TypeScript, JavaScript              │",
      "│ 🔗 GitHub: github.com/AyushCodes160/Sports-Club    │",
      "└────────────────────────────────────────────────────┘",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ 📚 Kitab Kendr – Book Recommendation App           │",
      "│ ────────────────────────────────────────────────── │",
      "│ Suggests similar books using cosine similarity.    │",
      "│ Simple interface for book lovers.                  │",
      "│                                                    │",
      "│ 💻 Tech Stack: HTML, CSS, JavaScript               │",
      "│ 🔗 GitHub: github.com/AyushCodes160/Kitab_Kendr... │",
      "└────────────────────────────────────────────────────┘",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ 🏋️ Real-Time Fitness Tracker                      │",
      "│ ────────────────────────────────────────────────── │",
      "│ Tracks pushups/squats using pose detection &       │",
      "│ gives real-time feedback.                          │",
      "│                                                    │",
      "│ 💻 Tech Stack: TypeScript, JavaScript, HTML, CSS   │",
      "│ 🔗 GitHub: github.com/AyushCodes160/Real-Time-...  │",
      "└────────────────────────────────────────────────────┘",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ 💰 Crypto Tracker                                  │",
      "│ ────────────────────────────────────────────────── │",
      "│ A live crypto price tracker with responsive UI     │",
      "│ and CoinGecko API integration.                     │",
      "│                                                    │",
      "│ 💻 Tech Stack: TypeScript, JavaScript, HTML, CSS   │",
      "│ 🔗 GitHub: github.com/AyushCodes160/Crypto-Tracker │",
      "└────────────────────────────────────────────────────┘",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ 🎮 Tetris Game Clone                               │",
      "│ ────────────────────────────────────────────────── │",
      "│ Classic Tetris game recreated for the web with     │",
      "│ full logic and scoring.                            │",
      "│                                                    │",
      "│ 💻 Tech Stack: HTML, CSS, JavaScript               │",
      "│ 🔗 GitHub: github.com/AyushCodes160/Tetris-game-   │",
      "└────────────────────────────────────────────────────┘",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ ❌⭕ Tic Tac Toe                                    │",
      "│ ────────────────────────────────────────────────── │",
      "│ A simple and fun 2-player Tic Tac Toe game.        │",
      "│                                                    │",
      "│ 💻 Tech Stack: HTML, CSS, JavaScript               │",
      "│ 🔗 GitHub: github.com/AyushCodes160/TIC-TAC-TOE    │",
      "└────────────────────────────────────────────────────┘",
      "",
      "┌────────────────────────────────────────────────────┐",
      "│ 🌐 SW Group Project (Web UI)                       │",
      "│ ────────────────────────────────────────────────── │",
      "│ A clean multi-section UI website for a group       │",
      "│ project, built with standard layout design.         │",
      "│                                                    │",
      "│ 💻 Tech Stack: HTML, CSS                           │",
      "│ 🔗 GitHub: github.com/AyushCodes160/S-W-group-...  │",
      "└────────────────────────────────────────────────────┘",
      "",
    ],
    
    experience: [
      "Work Experience:",
      "",
      "Community Moderator @ Discord Servers",
      "2022 - Present",
      "├── Moderated active communities with 1K+ members",
      "├── Managed roles, bots, and server structure",
      "├── Handled conflict resolution and support",
      "└── Tools: Discord, MEE6, Dyno, Carl-bot",
      "",
      "Minecraft Server Manager",
      "2021 - 2023",
      "├── Managed custom Minecraft servers (Survival & Modded)",
      "├── Installed plugins, optimized performance, handled backups",
      "├── Managed player permissions and in-game economy",
      "└── Tools: Spigot, PaperMC, LuckPerms, Multiverse",
      "",
      "Freelance Developer – Project Builder",
      "2022 - Present",
      "├── Built personal and academic projects for peers",
      "├── Delivered web apps, dashboards, and automation scripts",
      "├── Customized UIs and backend logic as per requirements",
      "└── Technologies: HTML, CSS, JS, React, Python",
      "",
    ],
    
    contact: [
      "Contact Information:",
      "",
      "  📧 Email:    ayushkumarkvs160@gmail.com",
      "  🐙 GitHub:   https://github.com/AyushCodes160",
      "  💼 LinkedIn: https://www.linkedin.com/in/ayush-kumar-278013326/",
      "  🌐 Website:  NA",
      "",
      "Feel free to reach out for collaborations",
      "or just to say hello! 👋",
      "",
    ],
    whoami: ["ayush-kumar"],
    ls: [
      "total 8",
      "drwxr-xr-x  2 ayush-kumar ayush-kumar 4096 Jan 15 10:30 projects/",
      "drwxr-xr-x  2 ayush-kumar ayush-kumar 4096 Jan 15 10:30 skills/",
      "-rw-r--r--  1 ayush-kumar ayush-kumar  256 Jan 15 10:30 about.txt",
      "-rw-r--r--  1 ayush-kumar ayush-kumar  512 Jan 15 10:30 contact.txt",
      "-rw-r--r--  1 ayush-kumar ayush-kumar  128 Jan 15 10:30 resume.pdf",
    ],
  }

  const asciiArt = [
    "    ╔══════════════════════════════════════════════════════════════╗",
    "    ║                                                              ║",
    "    ║      █████╗ ██╗   ██╗██╗   ██╗███████╗██╗  ██╗               ║",
    "    ║     ██╔══██╗╚██╗ ██╔╝██║   ██║██╔════╝██║  ██║               ║",
    "    ║     ███████║ ╚████╔╝ ██║   ██║███████╗███████║               ║",
    "    ║     ██╔══██║  ╚██╔╝  ██║   ██║╚════██║██╔══██║               ║",
    "    ║     ██║  ██║   ██║   ╚██████╔╝███████║██║  ██║               ║",
    "    ║     ╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚══════╝╚═╝  ╚═╝               ║",
    "    ║                                                              ║",
    "    ║     ██╗  ██╗██╗   ██╗███╗   ███╗ █████╗ ██████╗              ║",
    "    ║     ██║ ██╔╝██║   ██║████╗ ████║██╔══██╗██╔══██╗             ║",
    "    ║     █████╔╝ ██║   ██║██╔████╔██║███████║██████╔╝             ║",
    "    ║     ██╔═██╗ ██║   ██║██║╚██╔╝██║██╔══██║██╔══██╗             ║",
    "    ║     ██║  ██╗╚██████╔╝██║ ╚═╝ ██║██║  ██║██║  ██║             ║",
    "    ║     ╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝             ║",
    "    ║                                                              ║",
    "    ║                    Full Stack Developer                      ║",
    "    ║                                                              ║",
    "    ╚══════════════════════════════════════════════════════════════╝",
    "",
    "Welcome to my terminal portfolio! Type 'help' to get started.",
    "",
  ]

  useEffect(() => {
    setHistory([{ input: "", output: asciiArt }])
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    let output: string[] = []

    if (trimmedCmd === "") {
      output = [""]
    } else if (trimmedCmd === "clear") {
      setHistory([])
      setInput("")
      return
    } else if (commands[trimmedCmd as keyof typeof commands]) {
      output = commands[trimmedCmd as keyof typeof commands]
    } else if (trimmedCmd.startsWith("cat ")) {
      const filename = trimmedCmd.split(" ")[1]
      if (filename === "about.txt") {
        output = commands.about
      } else if (filename === "contact.txt") {
        output = commands.contact
      } else {
        output = [`cat: ${filename}: No such file or directory`]
      }
    } else {
      output = [`bash: ${trimmedCmd}: command not found`, "Type 'help' to see available commands."]
    }

    setHistory((prev) => [...prev, { input: cmd, output }])
    setInput("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(input)
    }
  }

  const handleTerminalClick = () => {
    inputRef.current?.focus()
  }

  return (
    <div
      className="min-h-screen bg-black text-green-400 font-mono text-sm p-4 cursor-text"
      onClick={handleTerminalClick}
    >
      <div ref={terminalRef} className="max-w-4xl mx-auto h-screen overflow-y-auto">
        {history.map((command, index) => (
          <div key={index} className="mb-2">
            {command.input && (
              <div className="flex items-center">
                <span className="text-green-500">ayush-kumar@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">{currentPath}</span>
                <span className="text-white">$ </span>
                <span className="text-green-400">{command.input}</span>
              </div>
            )}
            {command.output.map((line, lineIndex) => (
              <div key={lineIndex} className="whitespace-pre-wrap">
                {line}
              </div>
            ))}
          </div>
        ))}

        <div className="flex items-center">
          <span className="text-green-500">ayush-kumar@portfolio</span>
          <span className="text-white">:</span>
          <span className="text-blue-400">{currentPath}</span>
          <span className="text-white">$ </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent border-none outline-none text-green-400 font-mono text-sm p-0 focus:ring-0 focus:outline-none focus:border-none"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              boxShadow: "none",
            }}
            placeholder=""
            autoFocus
          />
          <span className="animate-pulse text-green-400">█</span>
        </div>
      </div>
    </div>
  )
}
