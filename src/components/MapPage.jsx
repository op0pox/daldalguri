import React, { useEffect, useRef, useState } from 'react';
import './css/MapPage.css'

const DUMMY_CAFE_LOCATIONS = [
    { id: 1, name: '레드불 카페', lat: 37.5665, lng: 126.9780 }, // 서울 시청 근처
    { id: 2, name: '스위트콘 카페', lat: 37.5600, lng: 126.9850 }, // 명동 근처
    { id: 3, name: '아토 커피', lat: 37.5500, lng: 126.9650 }, // 남산 근처
];


// 네이버 지도 API 라이브러리가 로드되었는지 확인하는 헬퍼
const isNaverMapsLoaded = () => typeof window.naver !== 'undefined' && typeof window.naver.maps !== 'undefined';

function MapPage({ onNavigate }) {
    //useRef: 지도 담을 DOM 요소 참조 
    const mapElement = useRef(null);

    // 지도에 표시할 위치의 데이터를 상태로 관리 DB 연동 시 필요함
    const [cafes, setCafes] = useState(DUMMY_CAFE_LOCATIONS);

    //지도 초기화 하고 마커 표시 로직
    useEffect(()=>{
        if(!isNaverMapsLoaded()) {
            console.error("Naver Maps API가 아직 로드 안 됨.");
            // API가 로드될 때까지 기다리거나, 로드 후 실행되게 이벤트 리스너 추가하기

            return;
        }

        const { naver } = window;
        const center = new naver.maps.LatLng(37.5665, 126.9780) //서울 시청 좌표... 지도 초기 중심 좌표

        //지도 설정(티스토리 설정 고대로 가져옴 맞게 바꿔야 함)
        const mapOptions = {
            center : center,
            zoom: 13, 
            minZoom: 10,
            zoomControlOptions:{
                style: naver.maps.ZoomControlStyle.SMALL,
                positon: naver.maps.Position.TOP_RIGHT,
            },
        };

        //지도 생성 지도객ㅊ체생성
        const map = new naver.maps.Map(mapElement.current, mapOptions);

        // 카페 위치 마커 표시
        cafes.forEach((cafe) => {
            const positon = new naver.maps.LatLng(cafe.lat, cafe.lng);
            
            // 마커 생성
            const marker =new naver.maps.Marker({
                map: map,
                positon: positon,
                title: cafe.name,
                icon: {
                    content: `<div style="padding: 5px; border-radius: 5px; background: #4A90E2; color: white; font-weight: bold; border: 2px solid white;">${cafe.name}</div>`,
                    size: new naver.maps.Size(38, 58),
                    anchor: new naver.maps.Point(19, 58)
                }
            });

            naver.maps.Event.addListener(marker, 'click', () => {
                const infoWindow = new naver.maps.InfoWindow({
                    content: `<div style="width: 150px; text-align: center; padding: 10px;"><b>${cafe.name}</b><br>클릭하여 상세 정보 보기</div>`,
                    maxWidth: 200
                });
                infoWindow.open(map, marker);
            });
        });

        //5. 컴포넌트 정리시키면 언마운트되면 지도 객체 정리
        return () => {
            //지도 객체 정리하는 로직 몰라요
        }
    }, [cafes]); //cafes 데이터가 변경될 때마다 재실행

    return (
        <div className="map-page-container">
            {/* 1. 하단 네비게이션 */}
            <div className="map-bottom-nav">
                <button className="nav-btn" onClick={() => onNavigate('chat')}>💬 챗봇으로 돌아가기</button>
                <button className="nav-btn" onClick={() => onNavigate('list')}>📋 리스트로 보기</button>
            </div>
            
            {/* 2. 지도가 렌더링될 영역 */}
            <div ref={mapElement} className="map-area">
                {!isNaverMapsLoaded() && <div className="loading-map">지도 API를 로드 중입니다...</div>}
            </div>
        </div>
    );
}

export default MapPage;