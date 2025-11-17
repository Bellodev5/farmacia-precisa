import React, { useState } from 'react'
import imagemFarmacia from '/assets/imagemFarmaciaFisica.png'

const Stores = () => {
  const [imageError, setImageError] = useState(false)
  
  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900 overflow-hidden" id="lojas">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            {!imageError ? (
              <img 
                alt="Interior da farmácia" 
                className="rounded-xl shadow-2xl w-full h-auto object-cover aspect-[4/3]" 
                src={imagemFarmacia}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="rounded-xl shadow-2xl w-full aspect-[4/3] bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 flex items-center justify-center">
                <div className="text-center p-8">
                  <svg className="w-20 h-20 mx-auto mb-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-600 dark:text-gray-300">
                    Imagem não encontrada.<br/>
                    Verifique o caminho da imagem.
                  </p>
                </div>
              </div>
            )}
            <div className="hidden lg:block absolute -bottom-8 -left-8 w-40 h-40 bg-purple-200/30 dark:bg-purple-500/10 rounded-full"></div>
            <div className="hidden lg:block absolute -top-8 -right-8 w-40 h-40 bg-blue-200/30 dark:bg-blue-500/10 rounded-full"></div>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-center lg:text-left">
                Visite Nossa Loja
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 text-center lg:text-left">
                Um espaço pensado para o seu conforto e bem-estar. Venha nos conhecer e receba um atendimento farmacêutico especializado.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center lg:text-left">Nossa Localização</h3>
              <div className="rounded-lg overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.527508573249!2d-52.3413899242694!3d-31.763543231321895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9511b55a093062cd%3A0xe33619f458dd2cc2!2sAv.%20Dom%20Joaquim%2C%20120%20-%20Tr%C3%AAs%20Vendas%2C%20Pelotas%20-%20RS%2C%2096070-000!5e0!3m2!1spt-BR!2sbr!4v1719791234567!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da Farmácia - Av. Dom Joaquim, 120, Loja 4, Pelotas/RS"
                  className="w-full h-48 sm:h-56"
                ></iframe>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-3 text-center lg:text-left">
                Av. Dom Joaquim, 120, Loja 4 - Três Vendas, Pelotas/RS
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stores