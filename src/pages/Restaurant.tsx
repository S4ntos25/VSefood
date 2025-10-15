import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { restaurants } from '../data/restaurants.ts';
import { useCart } from '../context/CartContext.tsx';

const RestaurantContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const RestaurantHeader = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const RestaurantImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
`;

const RestaurantInfo = styled.div`
  padding: 2rem;
`;

const RestaurantName = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 1rem;
`;

const RestaurantDescription = styled.p`
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const RestaurantMeta = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #888;
  font-weight: 500;
`;

const Rating = styled(MetaItem)`
  color: #ff6b6b;
  font-weight: 600;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #ff6b6b;
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 2rem;
  padding: 0.75rem 1.5rem;
  border: 2px solid #ff6b6b;
  border-radius: 25px;
  transition: all 0.3s ease;
  
  &:hover {
    background: #ff6b6b;
    color: white;
  }
`;

const MenuSection = styled.section`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const MenuTitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 2rem;
`;

const CategoryFilter = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const CategoryButton = styled.button<{ $active: boolean }>`
  padding: 0.75rem 1.5rem;
  border: 2px solid ${props => props.$active ? '#ff6b6b' : '#e0e0e0'};
  background: ${props => props.$active ? '#ff6b6b' : 'white'};
  color: ${props => props.$active ? 'white' : '#666'};
  border-radius: 25px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #ff6b6b;
    background: ${props => props.$active ? '#ff5252' : '#fff5f5'};
  }
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const MenuItem = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const MenuItemImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
`;

const MenuItemInfo = styled.div`
  padding: 1.5rem;
`;

const MenuItemName = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
`;

const MenuItemDescription = styled.p`
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
  font-size: 0.9rem;
`;

const MenuItemFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MenuItemPrice = styled.span`
  font-size: 1.3rem;
  font-weight: bold;
  color: #ff6b6b;
`;

const AddToCartButton = styled.button`
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
  }
`;

const NotFound = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
  font-size: 1.2rem;
`;

const Restaurant: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const restaurant = restaurants.find(r => r.id === id);

  if (!restaurant) {
    return (
      <RestaurantContainer>
        <BackButton to="/">← Voltar para restaurantes</BackButton>
        <NotFound>Restaurante não encontrado.</NotFound>
      </RestaurantContainer>
    );
  }

  const categories = ['Todos', ...Array.from(new Set(restaurant.menu.map(item => item.category)))];
  
  const filteredMenu = selectedCategory === 'Todos' 
    ? restaurant.menu 
    : restaurant.menu.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    });
  };

  return (
    <RestaurantContainer>
      <BackButton to="/">← Voltar para restaurantes</BackButton>
      
      <RestaurantHeader>
        <RestaurantImage src={restaurant.image} alt={restaurant.name} />
        <RestaurantInfo>
          <RestaurantName>{restaurant.name}</RestaurantName>
          <RestaurantDescription>{restaurant.description}</RestaurantDescription>
          <RestaurantMeta>
            <Rating>⭐ {restaurant.rating}</Rating>
            <MetaItem>🕒 {restaurant.deliveryTime}</MetaItem>
            <MetaItem>🚚 Taxa: R$ {restaurant.deliveryFee.toFixed(2)}</MetaItem>
          </RestaurantMeta>
        </RestaurantInfo>
      </RestaurantHeader>

      <MenuSection>
        <MenuTitle>Cardápio</MenuTitle>
        
        <CategoryFilter>
          {categories.map(category => (
            <CategoryButton
              key={category}
              $active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </CategoryButton>
          ))}
        </CategoryFilter>

        <MenuGrid>
          {filteredMenu.map(item => (
            <MenuItem key={item.id}>
              <MenuItemImage src={item.image} alt={item.name} />
              <MenuItemInfo>
                <MenuItemName>{item.name}</MenuItemName>
                <MenuItemDescription>{item.description}</MenuItemDescription>
                <MenuItemFooter>
                  <MenuItemPrice>R$ {item.price.toFixed(2)}</MenuItemPrice>
                  <AddToCartButton onClick={() => handleAddToCart(item)}>
                    Adicionar
                  </AddToCartButton>
                </MenuItemFooter>
              </MenuItemInfo>
            </MenuItem>
          ))}
        </MenuGrid>
      </MenuSection>
    </RestaurantContainer>
  );
};

export default Restaurant;