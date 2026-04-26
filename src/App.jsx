import { ThemeProvider } from "./components/ThemeProvider"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Skills } from "./components/Skills"
import { Projects } from "./components/Projects"
import { Contact } from "./components/Contact"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="dva-portfolio-theme">
      <div className="min-h-screen font-sans selection:bg-primary-500/30">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Contact />
        </main>
        
        <footer className="py-8 text-center text-slate-500 dark:text-base-400 border-t border-slate-200 dark:border-white/5 bg-white dark:bg-base-950">
          <p className="font-mono text-xs tracking-widest">© {new Date().getFullYear()} DATA.SYS // ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App
