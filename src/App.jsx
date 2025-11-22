import { useState } from 'react'
import './App.css'
import { v4 as uuidv4 } from 'uuid';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import ChatHeader from './components/ChatHeader';
import MenuListPage from './components/list_page/MenuListPage';
import MapPage from './components/MapPage';

const SERVER_URL = 'https://defaceable-unsimulative-jeanna.ngrok-free.dev'
const CAFE_LIST_URL = 

function App() {
  //전체 메시지 리스트
  const [messages, setMessages] = useState([])
  // 로딩 여부 응답 기다리는 중인지
  const [isLoading, setIsLoading] = useState(false);

  //사용자 정보?
  const [userInfo, setUserInfo] = useState({
    name: "user",
    //?모르겟음
  });

  // // chat | list | map
  const [currentView, setCurrentView] = useState('chat');

  const handleNavigate = (view) => {
    setCurrentView(view)
  }

  // 메시지 전송 및 로딩 상태 변경 짜야 함...
  const handleUserMessage = async (text) => {
    if (!text.trim()) return; //공백제가

    //사용자 메시지 객체 생성, 리스트에 추가
    const userMessage = {
      id: uuidv4(),
      text: text,
      sender: 'user',
      userName: userInfo.name,
      type: 'text',
    };

    setMessages((prevMessages)=> [...prevMessages, userMessage]);

    setIsLoading(true);

    // 서버 API 호출을 가정하고
    // try {
    //   // const aiResonse = await fetchAIResponse(text);

    //   setTimeout(()=>{
    //     const serverMessage = {
    //       id: uuidv4() + 1,
    //       text: `봇 응답: ${text}에 대한 답`,
    //       sender: "bot",
    //     };

    //     setMessages((prevMessages)=> [...prevMessages, serverMessage]);

    //     setIsLoading(false);
    //   }, 1000);

    // } catch (error) {
    //   console.error("ai 응답 에러:", error);
    //   setIsLoading(false);
    // }

      //임시 추천 응답 카드형식
    try {
      const isCardResponse = text.includes('카페 추천');

      const isOrderResponse = text.includes('메뉴 추천');

      setTimeout(()=>{

        let responseMessage;

        if (isCardResponse) {
          responseMessage = {
              id: uuidv4() + 1,
              sender: "bot",
              type: "card", //메시지 타입을 카드로 지정
              text: "주변 카페 정보를 리스트업 했습니다. 더 많은 카페 정보를 보고 싶으시면 말씀해주세요.", // 카드 위에 표시될 텍스트
              cards:[
                  {
                      id: 1,
                      title: "레드불 카페",
                      imageUrl: "https://placehold.co/200x150/4A90E2/ffffff?text=Cafe+A",
                      buttonText: "상세 메뉴 보기",
                      action: "VIEW_DETAIL",
                      actionValue: "레드불 카페",
                  },
                  {
                      id: 2,
                      title: "스위트콘 카페",
                      imageUrl: "https://placehold.co/200x150/4A90E2/ffffff?text=Cafe+B",
                      buttonText: "상세 메뉴 보기",
                      action: "VIEW_DETAIL",
                      actionValue: "스위트콘 카페",
                  },
                ]
            };
          } else if(isOrderResponse) {

              const firstMessage = {
                id: uuidv4(),
                sender: "bot",
                type: "text",
                text: ORDER_DATA_STRUCTURE.text,
              };
              setMessages((prevMessages) => [...prevMessages, firstMessage]);

              setTimeout(()=> {
                const orderCardMessage = {
                ...ORDER_DATA_STRUCTURE,
                id: uuidv4(), // 고유 ID 부여
              };
              setMessages((prevMessages) => [...prevMessages, orderCardMessage]);
              setIsLoading(false);
            }, 100)

        } else{
          //일반 응답 텍스트 응답
            responseMessage = {
              id: uuidv4(),
              text:`봇 응답: ${text}에 대한 답`,
              sender: "bot",
              type: 'text' //일반 응답은 텍스트로 지정
            };
        }
            setMessages((prevMessages) => [...prevMessages, responseMessage]);
            setIsLoading(false);
      }, 1000);
    } catch (error){
      console.error("AI 응답 에러:", error);
      setIsLoading(false);
    }

    const ORDER_DATA_STRUCTURE = {
      id: uuidv4(),
      sender: 'bot',
      type: "order",
      text: "사용자님이 평소 자주 방문하시는 연성 카페의 따뜻한 아메리카노 4500원 한 잔을 장바구니에 담았습니다. ",
      product: {
        cafeName: "연성카페",
        menuName: "따뜻한 아메리카노",
        price: 4500,
        distance: "50m",
        imageUrl: "https://placehold.co/100x100/A36A00/ffffff?text=Coffee",
        initialQuantity: 1,
      }
    };
  }

  const handleMenuAction = (action) => {
      if (action === '지도 보기') {
          handleNavigate('map');
      } else if (action === '리스트 보기') {
          handleNavigate('list');
      }
      // 필요하면 옵션 팝업 닫는 코드 추가하기..........
  };

  const handleCardAction = (card) => {
    if (card.action === 'VIEW_DETAIL') {
      handleUserMessage(`${card.actionValue} 상세 메뉴 보여줘 `);
    }
  }


  const handleOrderAction = (actionType, payload) => {
    if (actionType === 'checkout'){
      //DB 전송 시뮬ㄹ에이션
      console.log("=== [결제 데이터 DB 전송 시뮬레이션] ===");
      console.log("전송할 주문 정보:", payload);
      console.log("====================================");

      //챗봇에게 결제 완료 메시ㅣ를 보내 응답 유도
      handleUserMessage(`결제를 완료했습니다. ${payload.menuName} ${payload.quantity}개를 주문했습니다.`);
        
        // TODO: 여기서 Firestore 등의 DB 연동 코드를 추가합니다.

    } else if (actionType === 'reexplore') {
        // 챗봇에게 재탐색 요청 메시지를 보내 새 추천을 받습니다.
        handleUserMessage("다른 메뉴나 카페를 추천해줘");
    }
    

  }

  let content;

  if (currentView === 'list') {
    content = (
      <MenuListPage onNavigate={handleNavigate} />
    );
  } else if (currentView === 'map') {
    //ㅣㅈ도 보기 화면 MapPage 컴포넌트로 해야 함
    content = (

            <MapPage onNavigate={handleNavigate} /> //mappage연결
            // <div className="map-view-temp">
            //     <h2>📍 지도 보기 (준비 중)</h2>
            //     <button onClick={() => handleNavigate('chat')}>챗봇으로 돌아가기</button>
            //     <MenuListPage onNavigate={handleNavigate} /> {/* 임시로 MenuListPage 재활용 */}
            // </div>
        );
  } else {
    // 기본 채팅화면
    content = (
      <>
        <ChatHeader chatName="coffe Bot" />
        <ChatWindow 
          messages={messages} 
          isLoading={isLoading} 
          onCardAction = {handleCardAction} 
          onOrderAction = {handleOrderAction} 
        />
        <MessageInput
          onSendMessage={handleUserMessage}
          isInputDisabled = {isLoading}
          onMenuAction={handleMenuAction}
        />
      </>
    )
  }





  //구글에서 찾은 핸드폰 화면 높이에 딱 맞게
  // function setScreenSize() {
  //   let vh = window.innerHeight * 0.01;
  //   document.documentElement.style.setProperty("--vh", `${vh}px`);
  // }
  // useEffect(() => {
  //   setScreenSize();
  // });

  return (
      <div className="container">
        {content}
        {/* <ChatHeader chatName="coffee Bot" />
        <ChatWindow messages={messages} isLoading={isLoading} />

        <MessageInput
          onSendMessage={handleUserMessage}
          isInputDisabled={isLoading}
        /> */}
      </div>
  )
}

export default App
