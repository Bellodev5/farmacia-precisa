import React from 'react'
import celular from "/assets/celularComLOGO.png"

const Hero = () => {
  return (
    <section className="relative overflow-hidden hero-bg-gradient text-white min-h-screen flex items-center">
      <div className="hero-shape"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Envie sua <span className="block">Receita</span>
            </h1>
            <p className="text-xl md:text-2xl font-light mb-8">
              Sua fórmula manipulada, sem sair de casa.
            </p>
            
            <p className="text-lg text-gray-200 mb-8 max-w-md mx-auto lg:mx-0">
              Evite filas. Envie sua receita online e deixe que nossos farmacêuticos cuidem de tudo para você.
            </p>
            
            <div className="mt-8">
              <a 
                href="https://wa.me/555331998107?text=Olá! Gostaria de fazer um orçamento." 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-white text-primary font-bold py-4 px-12 rounded-lg text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                Faça seu Orçamento
              </a>
            </div>
          </div>
          
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative">
              <img 
                alt="Smartphone displaying a chat interface for sending prescriptions" 
                className="w-full max-w-lg md:max-w-xl lg:max-w-2xl mx-auto rounded-3xl transform animate-float" 
                src={celular}
                style={{
                  filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.4))'
                }}
              />
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-xl -z-10 scale-105"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero