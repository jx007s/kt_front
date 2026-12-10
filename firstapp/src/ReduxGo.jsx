import React from 'react';


//useSelector : 리덕스스토어의 상태를 조회 : initialState : {vv:0} 
// useDispatch : 액션 전달
import {useSelector, useDispatch} from 'react-redux'
// 액션생성 함수
import {increment, decrement, incrementByAmount} from './store/CounterSLice'

function ReduxGo(props) {

    // 현재 매개변수 : aaa -->  <Provider store={stst}>

    /*  ccc :    MyStore에서 지정한 값  -->  
        ccc --> counterRD --->    CounterSLice  --> 
        vv
    configureStore({
        reducer:{  // stst 가 관리할 전체 리듀서맵정의
            ccc:counterRD  // ccc 상태 키에 counterRD를 연결하여 state.ccc 로 접근 가능
        }
    })*/     

    const cnt = useSelector((aaa)=>aaa.ccc.vv)
    const dispatch = useDispatch()

    return (
        <>
        <h1>리덕스 이지롱</h1>
        <div>현재 카운트 :{cnt}</div>
        <button >증가</button>
        </>
    );
}

export default ReduxGo;