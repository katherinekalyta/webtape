import { Outlet, Link, useLocation } from 'react-router-dom'
import logoimage from '../assets/logo.png'

export default function Layout() {
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/product', label: 'Product' },
    { path: '/about', label: 'About' },
    { path: '/buyers', label: 'For Healthcare Providers' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img 
          src={logoimage}    
          alt="WebTape logo"
          className="h-25 w-auto object-contain"
          />
        </Link>


          <div className="hidden md:flex items-center gap-1 bg-gray-50 rounded-full px-2 py-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-white text-spider-slate shadow-sm'
                    : 'text-gray-600 hover:text-spider-slate'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            to="/contact"
            className="bg-spider-crimson text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors"
          >
            Get in Touch
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-spider-slate text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xl font-bold">WebTape</div>
            <div className="flex gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="text-gray-400 text-sm">
              © 2025 WebTape. Capstone EEE457.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}