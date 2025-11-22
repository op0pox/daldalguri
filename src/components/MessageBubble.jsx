// 말풍선 하나하나
// message 객체를 프롭스로 받는다. 
// {id: number, text: string, sender: 'user' | 'bot', ...}

import React from 'react';
import './css/MessageBubble.css';
import CardMessage from './CardMessage';
import OrderCard from './OrderCard';

/**
 * 개별 채팅 메시지를 표시하는 컴포넌트
 * @param {object} props
 * @param {object} props.message - 표시할 메시지 객체
 * @param {'user' | 'bot'} props.message.sender - 발신자 유형
 * @param {string} props.message.text - 메시지 내용
 */

function MessageBubble({message, onCardAction, onOrderAction }){
    //동적으로 클래스 이름 생성 message.sender 값에 따라
    const bubbleClassName = `message-bubble ${message.sender} ${message.type === 'card' ? 'card-message-shell' : ''}`;

    return (
        //멧지컨테이너 user냐 bot이냐 에 따라 정렬 오른쪽 왼쪽 정렬
        <div className={`message-container ${message.sender}`}>
            <div className={bubbleClassName}>
                {message.type === 'text' && (
                    <p className="message-text">{message.text}</p>
                )}

                {message.type === 'card' && (
                    <CardMessage 
                        message={message}
                        onCardAction={onCardAction}
                    />
                )}
                {message.type === 'order' && (
                    <OrderCard
                        message={message}
                        onCardAction={onOrderAction}
                    />
                )}
            </div>
        </div>
    )
}

export default MessageBubble;