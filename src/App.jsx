import './App.css';
import { Route, Routes, Link, useNavigate } from 'react-router-dom';

import Home from './pages/Home';
import Diary from './pages/Diary';
import New from './pages/New';
import Notfound from './pages/Notfound';
import Edit from './pages/Edit.jsx';

import Button from './components/Button.jsx';
import Header from './components/Header.jsx';

import { getEmotionImage } from './util/get-emotion-image.js';
import { createContext, useEffect, useReducer, useRef, useState } from 'react';

// 1. "/" : 모든 일기를 조회하는 Home
// 2. "/new" : 새로운 일기를 작성하는 New
// 3. "/diary" : 일기를 상세히 조회하는 Diary

//Routes안에는 Route만 들어갈 수 있음
//Routes 밖에 있는 모든 컴포넌트는 모든 페이지에 실행된다.

//링크로 넘어가야할 때에는 링크 컴포넌트 사용
//이벤트 핸들러 안에서 특정 조건에 따라 페이지 이동이 필요하다면 useNavigate라는 훅을 사용하면 됨. (React-router-dom)

function reducer(state, action) {
   let nextState;

   switch (action.type) {
      case 'INIT':
         return action.data;
      case 'CREATE': {
         nextState = [action.data, ...state];
         break;
      }
      case 'UPDATE': {
         nextState = state.map(item => (String(item.id) === String(action.data.id) ? action.data : item));
         break;
      }
      case 'DELETE': {
         nextState = state.filter(item => String(item.id) !== String(action.id));
         break;
      }
      default:
         return state;
   }
   localStorage.setItem('diary', JSON.stringify(nextState));
   return nextState;
}

export const DiaryStateContext = createContext(); // routes 감싸기
export const DiaryDispatchContext = createContext(); // routes 감싸기

function App() {
   const [isLoading, setIsLoading] = useState(true);

   const [data, dispatch] = useReducer(reducer, []);
   const idRef = useRef(0); // id겹치지 않기 위함

   useEffect(() => {
      const storedData = localStorage.getItem('diary');
      if (!storedData) {
         setIsLoading(false);
         return;
      }
      const parsedData = JSON.parse(storedData);
      if (!Array.isArray(parsedData)) {
         setIsLoading(false);
         return;
      }
      let maxId = 0;
      parsedData.forEach(item => {
         if (Number(item.id) > maxId) {
            maxId = Number(item.id);
         }
      });

      idRef.current = maxId + 1;

      dispatch({
         type: 'INIT',
         data: parsedData,
      });
      setIsLoading(false);
   }, []);

   //일기 추가
   const onCreate = (createdDate, emotionId, content) => {
      //새로운 일기 추가하는 기능
      dispatch({
         type: 'CREATE',
         data: {
            id: idRef.current++,
            createdDate,
            emotionId,
            content,
         },
      });
   };

   //기존 일기 수정
   const onUpdate = (id, createdDate, emotionId, content) => {
      //생성한 id를 불러옴
      dispatch({
         type: 'UPDATE',
         data: {
            id,
            createdDate,
            emotionId,
            content,
         },
      });
   };
   //기존 일기 삭제
   const onDelete = id => {
      //삭제할 id만 있으면 됨
      dispatch({
         type: 'DELETE',
         id,
      });
   };

   if (isLoading) {
      return <div>데이터 로딩중입니다 ...</div>;
   }
   return (
      <>
         <DiaryStateContext.Provider value={data}>
            <DiaryDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
               <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/new" element={<New />} />
                  <Route path="/diary/:id" element={<Diary />} />
                  <Route path="/edit/:id" element={<Edit />} />
                  <Route path="*" element={<Notfound />} />
               </Routes>
            </DiaryDispatchContext.Provider>
         </DiaryStateContext.Provider>
      </>
   );
}

export default App;
