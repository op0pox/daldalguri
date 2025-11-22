import React from 'react';
import './css/ChatHeader.css';

/**
 * @param {object} props
 * @param {string} props.chatName - 표시할 챗봇 이름 (선택 사항)
 */

function ChatHeader({chatName = 'AI 챗봇'}){
    return(
        <header className="chat-header">
            <h1 className="chat-title">{chatName}</h1>
        </header>
    );
}

export default ChatHeader;

