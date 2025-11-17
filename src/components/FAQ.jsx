import React, { useState } from 'react'

const FAQ = () => {
  const [openItems, setOpenItems] = useState([])

  const faqs = [
    {
      question: 'Como posso enviar minha receita?',
      answer: 'Você pode enviar sua receita de forma rápida e segura através do nosso site. Basta clicar no botão "Faça seu Orçamento", preencher o formulário e anexar uma foto ou arquivo PDF da sua receita. Nossa equipe de farmacêuticos entrará em contato em breve.'
    },
    // {
    //   question: 'Quais formas de pagamento são aceitas?',
    //   answer: 'Aceitamos as principais bandeiras de cartão de crédito (com parcelamento em até 4x sem juros), Pix e boleto bancário. Todas as transações são realizadas em um ambiente seguro.'
    // },
    // {
    //   question: 'Qual é o prazo de entrega?',
    //   answer: 'O prazo de entrega varia de acordo com a sua localidade e a complexidade da fórmula. Após a aprovação do orçamento, informaremos o prazo estimado. Geralmente, os pedidos para capitais são entregues em até 3 dias úteis.'
    // },
    {
      question: 'Os produtos manipulados são seguros?',
      answer: 'Sim. Todos os nossos produtos são manipulados seguindo rigorosos padrões de qualidade e as boas práticas de manipulação determinadas pela ANVISA. Utilizamos apenas matérias-primas certificadas e nossos laboratórios são equipados com tecnologia de ponta.'
    }
  ]

  const toggleItem = (index) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  return (
    <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-light dark:text-text-dark">Dúvidas Frequentes</h2>
          <p className="mt-4 text-lg text-subtle-light dark:text-subtle-dark">Encontre respostas para as perguntas mais comuns sobre nossos produtos e serviços.</p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-sm group">
              <button 
                className="flex items-center justify-between w-full p-6 cursor-pointer text-left"
                onClick={() => toggleItem(index)}
              >
                <span className="text-lg font-medium text-text-light dark:text-text-dark">{faq.question}</span>
                <span 
                  className={`material-icons text-accent-purple transition-transform duration-300 ${
                    openItems.includes(index) ? 'rotate-45' : ''
                  }`}
                >
                  add
                </span>
              </button>
              {openItems.includes(index) && (
                <div className="p-6 pt-0 text-subtle-light dark:text-subtle-dark">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ