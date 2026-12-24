
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050B18]/65 backdrop-blur-2xl">

      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">

        <a href="#home" className="text-3xl font-extrabold tracking-tight text-white">
          MU<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-slate-400 transition-colors duration-300 hover:text-cyan-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-cyan-400/40 bg-cyan-400/5 px-6 py-3 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-300 hover:bg-cyan-400/15 md:block"
        >
          Let's Talk ↗
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-2xl text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '×' : '☰'}
        </button>

      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#071426]/95 px-6 py-6 backdrop-blur-2xl md:hidden">

          <div className="flex flex-col gap-6">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-slate-300 transition-colors hover:text-cyan-300"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="w-fit rounded-full border border-cyan-400/40 px-6 py-3 text-sm text-cyan-300"
            >
              Let's Talk ↗
            </a>

          </div>

        </div>
      )}

    </header>
  )
}

export default Navbar
