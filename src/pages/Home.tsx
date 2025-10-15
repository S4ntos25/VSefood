import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { restaurants } from '../data/restaurants.ts';

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Hero = styled.section`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
`;

const SearchContainer = styled.div`
  max-width: 500px;
  margin: 0 auto 3rem;
  position: relative;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  border: 2px solid #e0e0e0;
  border-radius: 50px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #ff6b6b;
  }
  
  &::placeholder {
    color: #999;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const FilterButton = styled.button<{ $active: boolean }>`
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

const RestaurantsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
`;

const RestaurantCard = styled(Link)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
`;

const RestaurantImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const RestaurantInfo = styled.div`
  padding: 1.5rem;
`;

const RestaurantName = styled.h3`
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  color: #333;
`;

const RestaurantDescription = styled.p`
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
`;

const RestaurantMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #888;
`;

const Rating = styled.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #ff6b6b;
  font-weight: 600;
`;

const DeliveryInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
  font-size: 1.1rem;
`;

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', ...Array.from(new Set(restaurants.map(r => r.category)))];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || restaurant.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <HomeContainer>
      <Hero>
        <Title>VSEFOOD</Title>
        <Subtitle>Descubra os melhores restaurantes da sua cidade</Subtitle>
      </Hero>

      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Buscar restaurantes ou pratos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchContainer>

      <FilterContainer>
        {categories.map(category => (
          <FilterButton
            key={category}
            $active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </FilterButton>
        ))}
      </FilterContainer>

      {filteredRestaurants.length === 0 ? (
        <NoResults>
          Nenhum restaurante encontrado para sua busca.
        </NoResults>
      ) : (
        <RestaurantsGrid>
          {filteredRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} to={`/restaurant/${restaurant.id}`}>
              <RestaurantImage src={restaurant.image} alt={restaurant.name} />
              <RestaurantInfo>
                <RestaurantName>{restaurant.name}</RestaurantName>
                <RestaurantDescription>{restaurant.description}</RestaurantDescription>
                <RestaurantMeta>
                  <Rating>
                    ⭐ {restaurant.rating}
                  </Rating>
                  <DeliveryInfo>
                    <span>{restaurant.deliveryTime}</span>
                    <span>Taxa: R$ {restaurant.deliveryFee.toFixed(2)}</span>
                  </DeliveryInfo>
                </RestaurantMeta>
              </RestaurantInfo>
            </RestaurantCard>
          ))}
        </RestaurantsGrid>
      )}
    </HomeContainer>
  );
};

export default Home;