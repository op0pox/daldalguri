import React, {useState, useMemo} from 'react';
import './css/OrderCard.css';

function OrderCard({message, onOrderAction}){
    const product = message.product;

    const [quantity, setQuantity] = useState(product.initialQuantity);

    const totalPrice = useMemo(()=>{
        return (product.price * quantity).toLocaleString('ko-KR');
    }, [product.price, quantity]);

    const handleQuantityChange = (num) => {
        setQuantity(prev => {
            const newQuantity = prev + num;

            return newQuantity > 0 ? newQuantity : 1;
        });
    };

    //결제 버튼 클릭 핸들러
    const handleCheckout = () => {
        const orderData = {
            cafeName: product.cafeName,
            menuName: product.menuName,
            unitPrice: product.price,
            quantity: quantity,
            totalPrice: product.price * quantity,
            timestamp: new Date().toISOString(),
        };
        // 상위 컴포넌트로 결제 액션과 데이터를 전달
        onOrderAction('checkout', orderData);
    };
    // '재탐색' 버튼 클릭 핸들러
    const handleReexplore = () => {
        // 상위 컴포넌트로 재탐색 액션을 전달
        onOrderAction('reexplore');
    };

    return (
        <div className="order-card-container">
            {/* 1. 상단 텍스트 영역 */}
            <p className="order-intro-text">{message.text}</p>
            
            {/* 2. 메뉴 상세 정보 카드 */}
            <div className="product-card">
                
                {/* 왼쪽: 이미지 영역 */}
                <div className="product-image-box">
                    {/*  */}
                    <img src={product.imageUrl} alt={product.menuName} className="product-image" />
                </div>

                {/* 오른쪽: 정보 및 수량 조절 */}
                <div className="product-details">
                    <h3 className="product-title">{product.menuName}</h3>
                    <p className="product-location">
                        {message.product.distance} 거리 / {message.product.cafeName}
                    </p>
                    
                    <div className="price-quantity-row">
                        <span className="product-price">{totalPrice} 원</span>
                        
                        {/* 수량 조절 영역 */}
                        <div className="quantity-control">
                            <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>-</button>
                            <span className="quantity-display">{quantity}</span>
                            <button onClick={() => handleQuantityChange(1)}>+</button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* 3. 하단 액션 버튼 */}
            <div className="action-buttons">
                <button 
                    className="reexplore-button" 
                    onClick={handleReexplore}
                >
                    재탐색
                </button>
                <button 
                    className="checkout-button" 
                    onClick={handleCheckout}
                >
                    결제하기
                </button>
            </div>
        </div>
    );
}

export default OrderCard;