import React from "react";

const About = () => {
  const features = [
    {
      icon: "support_agent",
      title: "Atendimento Personalizado",
      description:
        "Nossos farmacêuticos estão sempre disponíveis para tirar suas dúvidas e oferecer a melhor solução para sua saúde.",
      color: "primary",
    },
    {
      icon: "spa",
      title: "Linhas Exclusivas",
      description:
        "Desenvolvemos linhas de produtos próprias, com fórmulas inovadoras para dermocosméticos e nutracêuticos.",
      color: "secondary-light",
    },
    {
      icon: "groups",
      title: "Compromisso com a Comunidade",
      description:
        "Apoiamos iniciativas locais de saúde e promovemos eventos educativos para o bem-estar da nossa comunidade.",
      color: "primary",
    },
    {
      icon: "science",
      title: "Laboratório Moderno",
      description:
        "Equipamentos de ponta para garantir a precisão e a qualidade de cada fórmula manipulada.",
      color: "secondary-light",
    },
    {
      icon: "eco",
      title: "Sustentabilidade",
      description:
        "Compromisso com práticas sustentáveis, desde a escolha de matérias-primas até nossas embalagens.",
      color: "primary",
    },
    {
      icon: "health_and_safety",
      title: "Fórmulas para Saúde",
      description:
        "Soluções personalizadas para tratamento de condições específicas e promoção do bem-estar geral.",
      color: "secondary-light",
    },
  ];

  
  const values = [
    {
      icon: "verified_user",
      title: "Qualidade e Confiança",
      description:
        "Selecionamos os melhores ingredientes e firmamos parcerias com fornecedores de renome para garantir a eficácia e segurança de cada fórmula. A confiança da classe médica é o nosso maior reconhecimento.",
      color: "primary",
    },
    {
      icon: "biotech",
      title: "Inovação e Tecnologia",
      description:
        "Investimos continuamente em tecnologia e na capacitação de nossos profissionais para oferecer o que há de mais moderno em manipulação, sempre buscando a melhoria contínua dos nossos processos.",
      color: "accent-purple",
    },
    {
      icon: "visibility",
      title: "Transparência",
      description:
        "Encaramos os desafios do mercado com clareza, mantendo um diálogo aberto com nossos clientes e parceiros sobre cada etapa do nosso trabalho, do atendimento à entrega do produto final.",
      color: "primary",
    },
  ];

  return (
    <section
      className="py-16 sm:py-24 bg-surface-light dark:bg-surface-dark"
      id="sobre"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-light dark:text-text-dark">
            O Cuidado que nos Torna Únicos
          </h2>
          <p className="mt-4 text-lg text-subtle-light dark:text-subtle-dark">
            Mais do que uma farmácia, somos um centro de saúde e bem-estar
            dedicado a você.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background-light dark:bg-background-dark p-8 rounded-xl shadow-lg text-center flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div
                className={`flex-shrink-0 bg-${feature.color}/10 p-4 rounded-full`}
              >
                <span
                  className={`material-icons ${
                    feature.color === "primary"
                      ? "text-primary"
                      : "text-secondary-light"
                  } text-4xl`}
                >
                  {feature.icon}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-text-light dark:text-text-dark">
                {feature.title}
              </h3>
              <p className="mt-2 text-subtle-light dark:text-subtle-dark flex-grow">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-light dark:text-text-dark">
              A Fórmula Precisa para o seu Bem-Estar
            </h2>
            <p className="mt-4 text-lg text-subtle-light dark:text-subtle-dark">
              Nascemos do propósito de promover saúde, bem-estar e qualidade de
              vida através de soluções personalizadas, fundamentadas na fé, na
              ética e no compromisso com a excelência.
            </p>

            <div className="mt-8 space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div
                    className={`flex-shrink-0 bg-${value.color}/10 p-3 rounded-full`}
                  >
                    <span
                      className={`material-icons ${
                        value.color === "primary"
                          ? "text-primary"
                          : value.color === "accent-purple"
                          ? "text-accent-purple"
                          : "text-secondary-light"
                      }`}
                    >
                      {value.icon}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-text-light dark:text-text-dark">
                      {value.title}
                    </h3>
                    <p className="text-subtle-light dark:text-subtle-dark">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              alt="Imagem da farmacia ou produtos"
              className="rounded-xl shadow-lg w-full h-auto object-cover"
              src="/"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
