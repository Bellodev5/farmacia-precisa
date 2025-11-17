import React, { useState } from 'react'
import logo from "/assets/iconPRECISAcolor.png"

const Header = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="bg-surface-light dark:bg-surface-dark shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center space-x-3 flex-shrink-0">
            <img src={logo} alt="Fórmula Precisa" className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24" />
          </div>
          
          <nav className="hidden md:flex items-center justify-center flex-1 space-x-10 mx-8">
            <a href="#sobre" className="text-text-light dark:text-text-dark hover:text-primary transition-colors font-medium text-lg">Sobre</a>
            <a href="#servicos" className="text-text-light dark:text-text-dark hover:text-primary transition-colors font-medium text-lg">Serviços</a>
            <a href="#lojas" className="text-text-light dark:text-text-dark hover:text-primary transition-colors font-medium text-lg">Lojas</a>
            <a href="#depoimentos" className="text-text-light dark:text-text-dark hover:text-primary transition-colors font-medium text-lg">Depoimentos</a>
            <a href="#contato" className="text-text-light dark:text-text-dark hover:text-primary transition-colors font-medium text-lg">Contato</a>
          </nav>
          
          <div className="hidden md:flex items-center space-x-4 flex-shrink-0">
            <a 
              href="https://wa.me/555331998107?text=Olá! Gostaria de fazer um orçamento." 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center shadow-lg hover:shadow-xl text-lg"
            >
              <span className="material-icons mr-2 text-xl">chat</span>
              Fale Conosco
            </a>
          </div>
          
          <button 
            id="mobile-menu-button" 
            className="md:hidden flex items-center text-text-light dark:text-text-dark"
            onClick={toggleMobileMenu}
          >
            <span className="material-icons text-4xl">menu</span>
          </button>
        </div>
        
        <div 
          id="mobile-menu" 
          className={`mobile-menu md:hidden py-6 border-t border-gray-200 dark:border-gray-700 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        >
          <div className="flex flex-col space-y-5">
            <a href="#sobre" className="text-text-light dark:text-text-dark hover:text-primary transition-colors text-lg font-medium py-2" onClick={closeMobileMenu}>Sobre</a>
            <a href="#servicos" className="text-text-light dark:text-text-dark hover:text-primary transition-colors text-lg font-medium py-2" onClick={closeMobileMenu}>Serviços</a>
            <a href="#lojas" className="text-text-light dark:text-text-dark hover:text-primary transition-colors text-lg font-medium py-2" onClick={closeMobileMenu}>Lojas</a>
            <a href="#depoimentos" className="text-text-light dark:text-text-dark hover:text-primary transition-colors text-lg font-medium py-2" onClick={closeMobileMenu}>Depoimentos</a>
            <a href="#contato" className="text-text-light dark:text-text-dark hover:text-primary transition-colors text-lg font-medium py-2" onClick={closeMobileMenu}>Contato</a>
            
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <a 
                href="https://wa.me/5511999999999?text=Olá! Gostaria de fazer um orçamento." 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center shadow-lg text-lg"
                onClick={closeMobileMenu}
              >
                <span className="material-icons mr-2">chat</span>
                Fale Conosco
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header