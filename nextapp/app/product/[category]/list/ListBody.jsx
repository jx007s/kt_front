import {notFound} from "next/navigation"
// notFound() 실행시 같은 폴더에 있는 not-found.jsx 파일 호출 : 자동 forwarding
// 같은 폴더에 not-found.jsx  파일이 없을 경우 상위 폴더의 not-found.jsx 검색

// app/product/[category]/list/page.jsx
//  [category]  :: 동적처리 - 변수로 받아온다
//  [] : 동적라우팅 인지 --> 
// http://localhost:3001/product/tv/list        --> category = tv  로 동적처리
// http://localhost:3001/product/phone/list     --> category = phone  로 동적처리
// http://localhost:3001/product/tablet/list    --> category = tablet  로 동적처리
// http://localhost:3001/product/car/list       --> category = car  로 동적처리

const DATA = {
    tv :["평면","스마트","벽걸이"],
    phone :["아이폰","어른폰","아저씨폰","메가폰"],
    tablet :["갤탭","아이패드"]

}


export default async function abcd({params}){

    const {category} = await params  //await : 비동기 객체 받아오기
    // category : 동적 라우팅 변수 - tv

    if(!DATA[category]){  // DATA 의 키 중 category 가 없을때
                            // DATA의 키 : tv, phone, table  <---  not-Found.jsx 로 진행 안함
                              //          car  <--- 키에 없으므로  not-Found.jsx 로 진행
        notFound()  //not-found.jsx 가져오기 
    }
    

    return (
        <>
            <h1>제품목록페이지 : {category}</h1>
            {DATA[category].map((vv,i)=><div key={i}>{vv}</div>)}
        </>

    )
}
