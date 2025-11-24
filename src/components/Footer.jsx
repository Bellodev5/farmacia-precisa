import React from 'react'
import logo from "/assets/formulareLOGO2.png"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-1">
            <img src={logo} alt="Formulare Logo" className="h-32 w-auto mb-4" />
            <div className="text-sm space-y-1 mt-6">
              <p className="font-semibold text-white">Formulare Manipulação</p>
              <p>CNPJ: 05.900.011/0001-41</p>
              <p className="text-xs text-gray-400 mt-2">CNPJ Numérico: 05900011000141</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Links</h4>
            <ul className="space-y-2">
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#sobre">Sobre Nós</a></li>
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#">Blog</a></li>
              <li><a className="text-base hover:text-blue-400 transition-colors" href="https://wa.me/5553984027907?text=Olá! Gostaria de conhecer mais sobre a Formulare.">Contato</a></li>
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Categorias</h4>
            <ul className="space-y-2">
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#">Dermocosméticos</a></li>
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#">Nutracêuticos</a></li>
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#">Saúde e Bem-estar</a></li>
              <li><a className="text-base hover:text-blue-400 transition-colors" href="#">Fitness</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contato</h4>

            <div className="text-sm space-y-1">
              <p><span className="font-medium text-white">E-mail:</span> formularemanipulacao@hotmail.com</p>
              <p><span className="font-medium text-white">Telefone:</span> (53) 3252-4175</p>
            </div>

            <div className="text-sm space-y-1 mt-6">
              <p className="font-semibold text-white mb-2">Endereço</p>
              <p>Rua Julio de Castilhos, 1487</p>
              <p>Complemento: Casa</p>
              <p>Bairro: Centro</p>
              <p>Canguçu - Rio Grande do Sul</p>
              <p>CEP: 96600-000</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Formulare Manipulação. Todos os direitos reservados.</p>
          <p className="mt-2">
            Desenvolvido por{' '}
            <a 
              href="https://github.com/Bellodev5" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              Guilherme Bello
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
