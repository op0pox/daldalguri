// 입력창 + 보내기 버튼
import React, {useState} from 'react';
import './css/MessageInput.css'
import optionIcon from '../assets/menu-button.png';
import micIcon from '../assets/mic.png';
import sendIcon from '../assets/send.png';



/**
 * @param {object} props 
 * @param {(text: string) => void} props.onSendMessage - 메시지 전송 시 호출할 부모 함수
 * @param {boolean} props.isInputDisabled - 입력 필드 비활성화 여부 (로딩 상태)
 */

function MessageInput({onSendMessage, isInputDisabled, onMenuAction}){
    const [inputText, setInputText] = useState('');

    const [isOptionsOpen, setIsOptionsOpen ] = useState(false);

    const handleSubmit = (e) => {

        //폼 제출할 때 페이지 새로고침 방지
        e.preventDefault();

        if (inputText.trim()){
            onSendMessage(inputText.trim());

            //입력 필드를 초기화
            setInputText('');
        }
    };

    //옵션 토클 함수
    const handleOptionsToggle = () => {
        setIsOptionsOpen (prev => !prev);
    };

    //옵션 선택
    const handleOptionAction = (action) => {
        // alert(`${action} 기능 실ㅇ행!`)
        onMenuAction(action);
        setIsOptionsOpen(false); //선택햇으니까 팝업 닫자
    };

    return(
    <form onSubmit={handleSubmit} className="message-input-container">
        {/* <div className="input-wrapper"> */}
            <button 
                type="button" 
                className="icon-button option-button"
                aria-label="옵션"
                onClick={handleOptionsToggle}
            >
                <img src={optionIcon} alt="옵션" />
            </button>

            {/* 옵션이 열렷을 때 */}
            {isOptionsOpen && (
                <div className = "options-popup">
                    <button 
                        type="button"
                        onClick={()=> handleOptionAction('지도 보기')}>
                            지도 보기
                    </button>
                    <button
                        type = "button"
                        onClick={() => handleOptionAction("리스트 보기")}>
                            리스트 보기
                    </button>
                </div>
            )}
            
            <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                    }
                }}
                placeholder="메시지를 입력하세요..."
                disabled={isInputDisabled}
                rows={1}
                className="message-textarea"
            />
            
            <button 
                type="button" 
                className="icon-button mic-button"
                aria-label="음성 입력"
            >
                <img src={micIcon} alt="mic" />
            </button>
            
            <button 
                type="submit"
                disabled={!inputText.trim() || isInputDisabled}
                className="icon-button send-button"
                aria-label="전송"
            >
                <img src={sendIcon} alt="send" />
            </button>
        {/* </div> */}
    </form>
)
}

export default MessageInput;

