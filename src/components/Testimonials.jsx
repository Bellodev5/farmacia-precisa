import React from 'react'
import jorge from "/assets/jorgeGomes.png"
import saulo from "/assets/sauloMachado.png"
import carmen from "/assets/carmenDuarte.png"

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Jorge Gomes',
      role: 'Avaliação feita no Google',
      image: jorge,
      rating: 5,
      text: '"Excelência no atendimento aliado a qualidade dos seus produtos faz com que a Fórmula Precisa se destaque no seu seguimento."'
    },
    {
      name: 'Saulo Machado',
      role: 'Avaliação feita no Google',
      image: saulo,
      rating: 5,
      text: '"Excelente manipulação confio há anos. Sempre q preciso recorro a eles."'
    },
    {
      name: 'Carmen Duarte',
      role: 'Avaliação feita no Google',
      image: carmen,
      rating: 5,
      text: '"Ótimo atendimento"'
    }
  ]

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="material-icons text-yellow-400 text-2xl">star</span>)
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="material-icons text-yellow-400 text-2xl">star_half</span>)
    }

    const remainingStars = 5 - stars.length
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<span key={`empty-${i}`} className="material-icons text-yellow-400 text-2xl">star_border</span>)
    }

    return stars
  }

  return (
    <section className="py-20 sm:py-32 bg-gray-50 dark:bg-gray-900" id="depoimentos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">O que nossos clientes dizem</h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300">Confiança e satisfação em cada fórmula manipulada.</p>
        </div>
        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col"
              >
                <div className="flex items-center mb-5">
                  {renderStars(testimonial.rating)}
                </div>
                <blockquote className="text-lg text-gray-600 dark:text-gray-300 flex-grow">
                  {testimonial.text}
                </blockquote>
                <div className="mt-8 flex items-center">
                  <img alt={`Avatar de ${testimonial.name}`} className="h-14 w-14 rounded-full object-cover" src={testimonial.image}/>
                  <div className="ml-4">
                    <p className="font-semibold text-lg text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-md text-gray-600 dark:text-gray-300">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials