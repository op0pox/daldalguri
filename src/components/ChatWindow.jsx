import MessageBubble from "./MessageBubble";
import './css/ChatWindow.css';

function ChatWindow({messages, isLoading, onCardAction, onOrderAction}){

    let loadingComponent = null;

    if (isLoading) {
        loadingComponent = (
            <div className="loading">
                <p>ai가 응답 생성 중...</p>
            </div>
        );
    }


    return(
        <div className = "window">
            {/* messages 배열이 유효한지 확인하고, 순회 시작 */}
            {messages.map((msg) => { 
                if (!msg || !msg.id) {
                    return null; 
                }

                return (
                    <MessageBubble
                        key={msg.id}
                        message={msg}
                        onCardAction={onCardAction}
                        onOrderAction={onOrderAction}
                    />
                );
            })}

            <div>
                {loadingComponent}
            </div>
        </div>
    )

}


export default ChatWindow;