import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useCart } from '../context/CartContext.tsx';

const CartContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const CartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const CartTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #333;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #ff6b6b;
  text-decoration: none;
  font-weight: 500;
  padding: 0.75rem 1.5rem;
  border: 2px solid #ff6b6b;
  border-radius: 25px;
  transition: all 0.3s ease;
  
  &:hover {
    background: #ff6b6b;
    color: white;
  }
`;

const CartContent = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
`;

const EmptyCartIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const EmptyCartText = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const BrowseButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: white;
  padding: 1rem 2rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
  }
`;

const CartItems = styled.div`
  margin-bottom: 2rem;
`;

const CartItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #e0e0e0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.h3`
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.25rem;
`;

const ItemRestaurant = styled.p`
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const ItemPrice = styled.span`
  color: #ff6b6b;
  font-weight: bold;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const QuantityButton = styled.button`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #f0f0f0;
  color: #666;
  font-weight: bold;
  transition: all 0.3s ease;
  
  &:hover {
    background: #ff6b6b;
    color: white;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    
    &:hover {
      background: #f0f0f0;
      color: #666;
    }
  }
`;

const Quantity = styled.span`
  font-weight: bold;
  min-width: 20px;
  text-align: center;
`;

const RemoveButton = styled.button`
  color: #ff4757;
  background: none;
  font-size: 1.2rem;
  padding: 0.5rem;
  border-radius: 50%;
  transition: all 0.3s ease;
  
  &:hover {
    background: #ff4757;
    color: white;
  }
`;

const CartSummary = styled.div`
  border-top: 2px solid #e0e0e0;
  padding-top: 2rem;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.1rem;
`;

const TotalRow = styled(SummaryRow)`
  font-size: 1.3rem;
  font-weight: bold;
  color: #333;
  border-top: 1px solid #e0e0e0;
  padding-top: 1rem;
  margin-top: 1rem;
`;

const CheckoutButton = styled(Link)`
  display: block;
  width: 100%;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: white;
  padding: 1.25rem;
  border-radius: 15px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  text-align: center;
  margin-top: 2rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.3);
  }
`;

const Cart: React.FC = () => {
  const { state, updateQuantity, removeItem } = useCart();

  const deliveryFee = state.items.length > 0 ? 5.99 : 0;
  const totalWithDelivery = state.total + deliveryFee;

  if (state.items.length === 0) {
    return (
      <CartContainer>
        <CartHeader>
          <CartTitle>Carrinho</CartTitle>
          <BackButton to="/">← Continuar comprando</BackButton>
        </CartHeader>
        
        <CartContent>
          <EmptyCart>
            <EmptyCartIcon>🛒</EmptyCartIcon>
            <EmptyCartText>Seu carrinho está vazio</EmptyCartText>
            <BrowseButton to="/">Explorar restaurantes</BrowseButton>
          </EmptyCart>
        </CartContent>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartHeader>
        <CartTitle>Carrinho ({state.items.reduce((sum, item) => sum + item.quantity, 0)} itens)</CartTitle>
        <BackButton to="/">← Continuar comprando</BackButton>
      </CartHeader>
      
      <CartContent>
        <CartItems>
          {state.items.map(item => (
            <CartItem key={item.id}>
              <ItemImage src={item.image} alt={item.name} />
              <ItemInfo>
                <ItemName>{item.name}</ItemName>
                <ItemRestaurant>{item.restaurantName}</ItemRestaurant>
                <ItemPrice>R$ {item.price.toFixed(2)}</ItemPrice>
              </ItemInfo>
              <QuantityControls>
                <QuantityButton
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </QuantityButton>
                <RemoveButton onClick={() => removeItem(item.id)}>
                  🗑️
                </RemoveButton>
              </QuantityControls>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <SummaryRow>
            <span>Subtotal:</span>
            <span>R$ {state.total.toFixed(2)}</span>
          </SummaryRow>
          <SummaryRow>
            <span>Taxa de entrega:</span>
            <span>R$ {deliveryFee.toFixed(2)}</span>
          </SummaryRow>
          <TotalRow>
            <span>Total:</span>
            <span>R$ {totalWithDelivery.toFixed(2)}</span>
          </TotalRow>
        </CartSummary>

        <CheckoutButton to="/checkout">
          Finalizar Pedido
        </CheckoutButton>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;