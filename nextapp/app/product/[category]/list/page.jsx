import { Suspense } from "react"
import ListBody from "./ListBody"
// notFound() 실행시 같은 폴더에 있는 not-found.jsx 파일 호출 : 자동 forwarding
// 같은 폴더에 not-found.jsx  파일이 없을 경우 상위 폴더의 not-found.jsx 검색

// app/product/[category]/list/page.jsx
//  [category]  :: 동적처리 - 변수로 받아온다
//  [] : 동적라우팅 인지 --> 
// http://localhost:3001/product/tv/list        --> category = tv  로 동적처리
// http://localhost:3001/product/phone/list     --> category = phone  로 동적처리
// http://localhost:3001/product/tablet/list    --> category = tablet  로 동적처리
// http://localhost:3001/product/car/list       --> category = car  로 동적처리



export default async function abcd({params}){

    // Suspense :  동적 라우팅에서 await params  호출 에 대한 일시정지 기능 부여
    //    동적 라우팅 변수를 자식 컴포넌트에 부여하여 처리 : 자식 컴포넌트에 params를 그대로 넘김
    return (
        <Suspense fallback={<div>상품목록 가져오는 중....</div>}>
            <ListBody params={params}/>
           
        </Suspense>

    )
}
