//Redux store 설정,생성하는 함수
import {configureStore} from "@reduxjs/toolkit"

// './CounterSLice.js'에서 기본으로 export 하는 리듀서 함수
//export default counterSlice.reducer
import counterRD from './CounterSLice'

// stst 라는 이름으로 store 내보내기 
export const stst = configureStore({
    reducer:{  // stst 가 관리할 전체 리듀서맵정의
        ccc:counterRD  // ccc 상태 키에 counterRD를 연결하여 state.ccc 로 접근 가능
    }
})      //store 생성 완료
