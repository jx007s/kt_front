import React from 'react';


//useSelector : 리덕스스토어의 상태를 조회 : initialState : {vv:0} 
// useDispatch : 액션 전달
import {useSelector, useDispatch} from 'react-redux'
// 액션생성 함수
import {increment, incrementByAmount} from './store/CounterSLice'

import ReduxGo2 from './components/propgo/ReduxGo2';

function ReduxGo(props) {

    // 현재 매개변수 : aaa -->  <Provider store={stst}>

    /*  ccc :    MyStore에서 지정한 값  -->  
        ccc --> counterRD --->    CounterSLice  --> 
        vv
    configureStore({
        reducer:{  // stst 가 관리할 전체 리듀서맵정의
            ccc:counterRD  // ccc 상태 키에 counterRD를 연결하여 state.ccc 로 접근 가능
        }
    })
        값이 바뀔때마다 리렌더링    
    */     
    const cnt = useSelector((aaa)=>aaa.ccc.vv)
    //store(stst) 로 액션 객체를 보내 상태변경하는 dispatch 함수가져옴
    const dispatch = useDispatch()

    return (
        <>
        <h1>리덕스 이지롱</h1>
        
        <div>현재 카운트 :{cnt}</div>
        {/* 클릭 -> incement가 만든 액션 {type:"counter/increment"}  를 dispatch 하여 실행 ==> setState 형태로 실행
                    리렌더링
        */}
        <button onClick={()=>dispatch(increment())}>증가</button>
        <button onClick={()=>dispatch(incrementByAmount(5))}>5증가</button>
        <ReduxGo2/>
        </>
    );
}

export default ReduxGo;