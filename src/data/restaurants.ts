export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  category: string;
  menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizzaria Bella Vista',
    description: 'As melhores pizzas artesanais da cidade',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    rating: 4.8,
    deliveryTime: '30-45 min',
    deliveryFee: 5.99,
    category: 'Pizza',
    menu: [
      {
        id: '1-1',
        name: 'Pizza Margherita',
        description: 'Molho de tomate, mussarela, manjericão fresco',
        price: 32.90,
        image: '/images/pizza-margherita.svg',
        category: 'Pizza'
      },
      {
        id: '1-2',
        name: 'Pizza Pepperoni',
        description: 'Molho de tomate, mussarela, pepperoni',
        price: 38.90,
        image: '/images/pizza-pepperoni.svg',
        category: 'Pizza'
      },
      {
        id: '1-3',
        name: 'Pizza Quattro Formaggi',
        description: 'Mussarela, gorgonzola, parmesão, provolone',
        price: 42.90,
        image: '/images/pizza-quattro-formaggi.svg',
        category: 'Pizza'
      }
    ]
  },
  {
    id: '2',
    name: 'Burger House',
    description: 'Hambúrguers gourmet e batatas especiais',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',
    rating: 4.6,
    deliveryTime: '25-35 min',
    deliveryFee: 4.99,
    category: 'Hambúrguer',
    menu: [
      {
        id: '2-1',
        name: 'Classic Burger',
        description: 'Hambúrguer artesanal, alface, tomate, cebola',
        price: 28.90,
        image: '/images/classic-burger.svg',
        category: 'Hambúrguer'
      },
      {
        id: '2-2',
        name: 'Bacon Burger',
        description: 'Hambúrguer artesanal, bacon, queijo, molho especial',
        price: 34.90,
        image: '/images/bacon-burger.svg',
        category: 'Hambúrguer'
      },
      {
        id: '2-3',
        name: 'Batata Frita Especial',
        description: 'Batatas fritas crocantes com temperos especiais',
        price: 18.90,
        image: '/images/batata-frita.svg',
        category: 'Acompanhamento'
      }
    ]
  },
  {
    id: '3',
    name: 'Sushi Zen',
    description: 'Culinária japonesa autêntica e fresca',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    rating: 4.9,
    deliveryTime: '40-55 min',
    deliveryFee: 7.99,
    category: 'Japonesa',
    menu: [
      {
        id: '3-1',
        name: 'Combo Sashimi',
        description: 'Seleção de sashimis frescos: salmão, atum, peixe branco',
        price: 45.90,
        image: '/images/sashimi.svg',
        category: 'Sashimi'
      },
      {
        id: '3-2',
        name: 'Combo Sushi',
        description: '12 peças variadas de sushi tradicional',
        price: 52.90,
        image: '/images/sushi.svg',
        category: 'Sushi'
      },
      {
        id: '3-3',
        name: 'Hot Roll Salmão',
        description: 'Hot roll empanado com salmão e cream cheese',
        price: 38.90,
        image: '/images/hot-roll.svg',
        category: 'Hot Roll'
      }
    ]
  },
  {
    id: '4',
    name: 'Pasta & Basta',
    description: 'Massas artesanais e molhos especiais',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop',
    rating: 4.7,
    deliveryTime: '35-50 min',
    deliveryFee: 6.99,
    category: 'Italiana',
    menu: [
      {
        id: '4-1',
        name: 'Spaghetti Carbonara',
        description: 'Massa fresca, bacon, ovos, parmesão',
        price: 36.90,
        image: '/images/spaghetti-carbonara.svg',
        category: 'Massa'
      },
      {
        id: '4-2',
        name: 'Lasanha Bolonhesa',
        description: 'Camadas de massa, molho bolonhesa, queijos',
        price: 42.90,
        image: '/images/lasanha-bolonhesa.svg',
        category: 'Massa'
      },
      {
        id: '4-3',
        name: 'Risotto de Camarão',
        description: 'Arroz arbóreo, camarões, vinho branco',
        price: 48.90,
        image: '/images/risotto-camarao.svg',
        category: 'Risotto'
      }
    ]
  },
  {
    id: '5',
    name: 'Açaí & Cia',
    description: 'Açaí natural e sobremesas geladas',
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop',
    rating: 4.5,
    deliveryTime: '15-25 min',
    deliveryFee: 3.99,
    category: 'Sobremesa',
    menu: [
      {
        id: '5-1',
        name: 'Açaí 500ml',
        description: 'Açaí puro com granola, banana, mel',
        price: 18.90,
        image: '/images/acai-500ml.svg',
        category: 'Açaí'
      },
      {
        id: '5-2',
        name: 'Açaí Premium 700ml',
        description: 'Açaí com frutas, granola, leite condensado, nutella',
        price: 26.90,
        image: '/images/acai-premium.svg',
        category: 'Açaí'
      },
      {
        id: '5-3',
        name: 'Smoothie de Frutas',
        description: 'Mix de frutas vermelhas com iogurte',
        price: 16.90,
        image: '/images/smoothie-frutas.svg',
        category: 'Bebida'
      }
    ]
  },
  {
    id: '6',
    name: 'Taco Loco',
    description: 'Comida mexicana autêntica e saborosa',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    rating: 4.4,
    deliveryTime: '30-40 min',
    deliveryFee: 5.99,
    category: 'Mexicana',
    menu: [
      {
        id: '6-1',
        name: 'Tacos de Carne',
        description: '3 tacos com carne temperada, cebola, coentro',
        price: 24.90,
        image: '/images/tacos-carne.svg',
        category: 'Taco'
      },
      {
        id: '6-2',
        name: 'Burrito Completo',
        description: 'Tortilla com carne, feijão, arroz, queijo, guacamole',
        price: 32.90,
        image: '/images/burrito-completo.svg',
        category: 'Burrito'
      },
      {
        id: '6-3',
        name: 'Nachos Supreme',
        description: 'Tortilla chips com queijo derretido, jalapeños, guacamole',
        price: 28.90,
        image: '/images/nachos-supreme.svg',
        category: 'Entrada'
      }
    ]
  }
];