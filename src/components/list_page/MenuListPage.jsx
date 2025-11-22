import React, { useState } from "react";
import '../css/MenuListPage.css';

//임시 데이터
const dummyCafeData = [
    { id: 1, name: '자고 싶어', menus: [{ id: 101, name: '아이스 아메리카노', price: '4,500원', img: '...' }, { id: 102, name: '카페 라떼', price: '5,000원', img: '...' }] },
    { id: 2, name: '침대갈래', menus: [{ id: 201, name: '에너지드링크', price: '4,200원', img: '...' }] },
];

//개별 메뉴 컴포넌트
function MenuItem({menu}) {
    return (
        <div className="menu-item">
            <img src={menu.img} alt={menu.name} />
            <p className="menu-name">{menu.name}</p>
            <p className="menu-price">{menu.price}</p>
        </div>
    );
}

// 카페 섹션 컴포넌트
function CafeSection({ cafe }) {
    return (
        <div className = 'cafe-section'>
            <h2>{cafe.name}</h2>
            <div className = "menu-scroll">
                {cafe.menus.map(menu => (
                    <MenuItem key={menu.id} menu={menu} />
                ))}
            </div>
        </div>
    )
}

// 메뉴 리스트 페이지 컴포넌트
function MenuListPage({onNavigate}){

    // 초기에는 빈 배열로 useEffect를 통해 데이터를 받아옴 큰일이다 이거 공부안하고넘겻는디 ;;

    const [cafes, setCafes] = useState(dummyCafeData);
    const [searchTerm, setSearchTerm] = useState('');

    // 실제 API 호출 로직 들어갈 곳~ 이젠 모르것다
    // useEffect(() => {
    //     fetchData().then(data => setCafes(data));
    // }, []);

    //검색창도 해야하는ㄷ 이거 어케 검색되게함 아무생각이안들고
    //어서지옥같은~여기서날꺼내줘~

    //프론트엔드필터링으로 간단 제작해준 지피띠니
    const filteredCafes = cafes.map(cafe => ({
        ...cafe,
        menus: cafe.menus.filter(menu =>
            menu.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    })).filter(cafe => cafe.menus.length>0);

    return (
        <div className="menu-list-page-ctn">
            {/* 검색 컨텅ㄹ너 */}
            <div className="search-container">
                <div className="search-wrapper">
                    <span className="search-icon">짱!</span>
                    <input
                        type = "text"
                        className="search-box"
                        placeholder="검색"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="content">
                {filteredCafes.map(cafe => (
                    <CafeSection key={cafe.id} cafe={cafe} />
                ))}

                {filteredCafes.length === 0 && (
                    <p style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>검색 결과 음</p>
                )}
            </div>

            <div className="bottom-nav">
                <button className='nav-btn' onClick={()=> onNavigate('map')}>지도 보기</button>
                <button className='nav-btn' onClick={()=> onNavigate('list')}>리스트 보기</button>
            </div>
        </div>

        
    )

}

export default MenuListPage;
