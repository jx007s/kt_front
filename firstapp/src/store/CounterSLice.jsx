import React, { useState } from 'react';
import {useSelector, useDispatch} from "react-redux"


function CounterSLice(props) {

    const value = useSelector((state)=> state.cnt.value)  // Redux 스토어의 cnt 슬라이스 안 value 상태값을 조회
    const dispatch = useDispatch() // Redux 스토어에 액션(이벤트)를 보낼 dispatch 함수 가져오기
    const [amount, setAmount] = useState(0)



    return (
        <div>
            
        </div>
    );
}

export default CounterSLice;