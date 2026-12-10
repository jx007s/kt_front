// 리듀서 슬라이스(상태+리듀서+액션) 을 생성하는 createSlice 함수 가져오기
import {createSlice} from "@reduxjs/toolkit"

const counterSlice = createSlice({
    name:"counter",             // 슬라이스 이름 : 액션이름앞에 붙어서 처리
                                // 액션(increment) --> counter/increment
    initialState : {vv:0},          // 현재슬라이스(counter) 가 관리할 객체 초기값
    reducers:{                      // 현재 슬라이스의 상태를 변경하는 리듀서함수들의 객체(액션을 모아놓은 객체)
        increment:(state)=>{        // increment: 액션명 , 현재state를 받아옴=> initialState : {vv:0}
            state.vv += 1           // vv 값 1 증가
        },
        decrement:(state)=>{
            state.vv -= 1           //vv 값 1 감소
        },
        incrementByAmount:(state, action)=>{  // action.payload 로 외부값을 받아 증가시키는 리듀서
            state.vv += action.payload
        }
    }
})




export const {increment, decrement, incrementByAmount} = counterSlice.actions
// 각 컴포넌트에서 dispatch 할 수 있도록 액션 생성함수들을 내보낸다

export default counterSlice.reducer //스토어에 등록할 수 있도록 슬라이스의 통합리듀서 함수를 기본으로 내보낸다