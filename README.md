# 🖥️ Terminal Portfolio

A modern, interactive terminal-style portfolio website built with Next.js, React, and TypeScript. Experience my portfolio through a nostalgic command-line interface that showcases my skills, projects, and experience.

## 🚀 Live Demo

Visit the live portfolio: [Terminal Portfolio](https://your-deployment-url.com)

## ✨ Features

- **Interactive Terminal Interface**: Navigate through my portfolio using familiar terminal commands
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Modern Tech Stack**: Built with Next.js 15, React 19, and TypeScript
- **Beautiful UI Components**: Styled with Tailwind CSS and Radix UI
- **Type-safe Development**: Full TypeScript support for better development experience
- **Command System**: Supports various commands like `help`, `about`, `skills`, `projects`, `experience`, `contact`, and more

## 🛠️ Tech Stack

- **Framework**: Next.js 15.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Deployment**: Vercel (recommended)

## 📋 Available Commands

| Command | Description |
|---------|-------------|
| `help` | Display all available commands |
| `about` | Learn about me and my background |
| `skills` | View my technical skills with proficiency levels |
| `projects` | See my featured projects with descriptions |
| `experience` | View my work experience and achievements |
| `contact` | Get my contact information |
| `whoami` | Display current user |
| `ls` | List directory contents |
| `cat <filename>` | Display file contents |
| `clear` | Clear the terminal screen |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AyushCodes160/Terminal-Like-Portfolio.git
   cd Terminal-Like-Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio.

## 📁 Project Structure

```
terminal-portfolio/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # UI components (Radix UI)
│   └── theme-provider.tsx # Theme provider
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
├── styles/               # Additional styles
├── terminal-portfolio.tsx # Main terminal component
└── README.md             # This file
```

## 🎨 Customization

### Adding New Commands

To add new commands to the terminal:

1. Open `terminal-portfolio.tsx`
2. Add your command to the `commands` object
3. Update the `help` command to include your new command

Example:
```typescript
const commands = {
  // ... existing commands
  newcommand: [
    "This is my new command!",
    "It can have multiple lines of output.",
    "",
  ],
}
```

### Styling

The project uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.ts`
- Global styles in `app/globals.css`
- Component-specific styles using Tailwind classes

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📱 Responsive Design

The terminal portfolio is fully responsive and works great on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 About Me

**Ayush Kumar Mandal** - Full Stack Developer

- 🎓 B.Tech CSE (AI & ML) student at NST-ADYPU
- 💻 Passionate about building responsive and intelligent web applications
- 🛠️ Skilled in React, TypeScript, Node.js, Python, and more
- 🌱 Always learning and exploring new technologies

## 📞 Contact

- 📧 Email: [ayushkumarkvs160@gmail.com](mailto:ayushkumarkvs160@gmail.com)
- 🐙 GitHub: [@AyushCodes160](https://github.com/AyushCodes160)
- 💼 LinkedIn: [Ayush Kumar](https://www.linkedin.com/in/ayush-kumar-278013326/)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) for accessible UI components
- [Lucide](https://lucide.dev/) for beautiful icons

---

⭐ If you found this project helpful, please give it a star on GitHub!

Made with ❤️ by [Ayush Kumar](https://github.com/AyushCodes160)
