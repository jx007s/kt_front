import React from 'react';

// useDispatch : 액션 전달
import {useDispatch} from 'react-redux'
// 액션생성 함수
import {decrement} from '../../store/CounterSLice'

function ReduxGo2(props) {

    
    //store(stst) 로 액션 객체를 보내 상태변경하는 dispatch 함수가져옴
    const dispatch = useDispatch()

    return (
        <>
        <h1>리덕스2 이지롱</h1>
   
        <button onClick={()=>dispatch(decrement())}>감소</button>

        </>
    );
}

export default ReduxGo2;