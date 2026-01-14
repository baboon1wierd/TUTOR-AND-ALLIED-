import { useState } from 'react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-green-600">Tutor & Allied Solutions</div>
        <nav className="hidden md:flex space-x-6">
          <a href="#home" className="text-gray-700 hover:text-green-600 transition">Home</a>
          <a href="#services" className="text-gray-700 hover:text-green-600 transition">Services</a>
          <a href="#pricing" className="text-gray-700 hover:text-green-600 transition">Pricing</a>
          <a href="#contact" className="text-gray-700 hover:text-green-600 transition">Contact</a>
        </nav>
        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <a href="#home" className="block px-4 py-3 text-gray-700 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#services" className="block px-4 py-3 text-gray-700 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#pricing" className="block px-4 py-3 text-gray-700 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Pricing</a>
          <a href="#contact" className="block px-4 py-3 text-gray-700 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  )
}

export default Header