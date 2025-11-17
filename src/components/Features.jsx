import React from 'react'

const Features = () => {
  const features = [
    {
      icon: 'verified',
      title: 'Ingredientes de Qualidade',
      description: 'Matérias-primas certificadas'
    },
    {
      icon: 'biotech',
      title: 'Fórmulas Personalizadas',
      description: 'Soluções feitas para você'
    },
    {
      icon: 'local_shipping',
      title: 'Entrega Rápida',
      description: 'Receba em todo o Brasil'
    },
    {
      icon: 'support_agent',
      title: 'Apoio Farmacêutico',
      description: 'Conte com nossos especialistas'
    }
  ]

  return (
    <section className="py-16 sm:py-24" id="servicos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 rounded-lg bg-surface-light dark:bg-surface-dark shadow-sm">
              <div className="flex-shrink-0 bg-primary/10 p-3 rounded-full">
                <span className="material-icons text-primary">{feature.icon}</span>
              </div>
              <div>
                <h3 className="text-md font-bold text-text-light dark:text-text-dark">{feature.title}</h3>
                <p className="text-sm text-subtle-light dark:text-subtle-dark">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features