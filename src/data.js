export const properties = [
  {
    id: 1,
    title: 'Vila Moderna de 4 Quartos com Vista para o Mar',
    address: '123 Avenida do Sol, Rio de Janeiro, RJ',
    price: 'R$ 1.250.000',
    type: 'Venda',
    beds: 4,
    baths: 3.5,
    sqft: '320',
    garage: 2,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ],
    description: "Bem-vindo a esta deslumbrante vila contemporânea situada no coração do Rio de Janeiro. Esta obra-prima arquitetônica oferece vistas inigualáveis do oceano e da linha do horizonte da cidade. Projetada com foco na vida interna-externa, o piso principal de conceito aberto possui paredes de vidro do chão ao teto que se abrem para um terraço privado e piscina de borda infinita.\n\nA cozinha do chef está equipada com eletrodomésticos de última geração, armários personalizados e uma enorme ilha em cascata. A suíte master é um santuário próprio, com varanda privativa, banheiro em estilo spa com banheira de imersão e um closet estilo boutique. Tecnologia de casa inteligente está integrada em toda a residência.",
    featured: true,
    agent: {
      name: 'Marcos Silva',
      title: 'Consultor Imobiliário Sênior',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  },
  {
    id: 2,
    title: 'Residencial Pinheiros',
    address: 'Rua das Árvores 12, São Paulo, SP',
    price: 'R$ 875.000',
    type: 'Venda',
    beds: 4,
    baths: 3,
    sqft: '310',
    garage: 2,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    images: [],
    description: "Bela casa de família em um bairro suburbano tranquilo. Possui um grande quintal, cozinha atualizada e áreas de estar espaçosas.",
    featured: false,
    agent: {
      name: 'Sarah Souza',
      title: 'Corretora',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  },
  {
    id: 3,
    title: 'Vilas Baía Azul',
    address: 'Torre do Céu 88, Florianópolis, SC',
    price: 'R$ 2.400.000',
    type: 'Venda',
    beds: 5,
    baths: 4,
    sqft: '450',
    garage: 3,
    image: 'https://images.unsplash.com/photo-1613490908592-fd5e6f52ad33?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    images: [],
    description: "A vida de luxo no seu melhor. Esta deslumbrante vila oferece acesso privativo à praia, um home theater e uma adega.",
    deal: true,
    agent: {
      name: 'Miguel Santos',
      title: 'Agente de Imóveis de Luxo',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  },
  {
    id: 4,
    title: 'Casa de Vidro Moderna',
    address: 'Estrada do Vale 150, Curitiba, PR',
    price: 'R$ 18.500 / mês',
    type: 'Aluguel',
    beds: 3,
    baths: 3,
    sqft: '280',
    garage: 2,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    images: [],
    description: "Um sonho minimalista cercado pela natureza. Janelas do chão ao teto borram a linha entre a vida interior e exterior.",
    featured: true,
    agent: {
      name: 'Marcos Silva',
      title: 'Consultor Imobiliário Sênior',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  },
  {
    id: 5,
    title: 'Casa Familiar Suburbana',
    address: 'Rua das Flores 320, Belo Horizonte, MG',
    price: 'R$ 450.000',
    type: 'Venda',
    beds: 4,
    baths: 2,
    sqft: '220',
    garage: 1,
    image: 'https://images.unsplash.com/photo-1583608205712-bea747c3e1e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    images: [],
    description: "Casa charmosa em um distrito escolar muito bem avaliado. Recém-pintada e pronta para morar.",
    featured: false,
    agent: {
      name: 'Sarah Souza',
      title: 'Corretora',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  },
  {
    id: 6,
    title: 'Loft no Centro',
    address: 'Via Urbana 25, Brasília, DF',
    price: 'R$ 620.000',
    type: 'Venda',
    beds: 1,
    baths: 1,
    sqft: '110',
    garage: 0,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    images: [],
    description: "Loft industrial chique no coração da cidade. Tijolos aparentes, tetos altos e a uma curta distância dos melhores restaurantes.",
    deal: true,
    agent: {
      name: 'Miguel Santos',
      title: 'Agente de Imóveis de Luxo',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  }
];
