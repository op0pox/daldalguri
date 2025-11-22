import React from 'react';

function CardMessage({message, onCardAction}){

    return(
        <div className="card-message-container">
            <p className="card-message-containder">{message.text}</p>

            <div className="card-listpscroll">
                {message.cards.map(card => (
                    <div key={card.id} className="interactive-card">

                        {/* 카드 영역 */}
                        <div className="card-info">
                            <h3 className="card-title">{card.title}</h3>
                            <img src={card.imgUrl} alt={card.title} className="card-image" />
                        </div>
                        {/* 버튼 부분 */}
                        <button
                            className='card-button'
                            // 버튼 클릭 시 app.jsx 상위 컴포넌트로 액션을 전달
                            onClick={()=>onCardAction(card)}
                        >
                            {card.buttonText}
                        </button>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default CardMessage;