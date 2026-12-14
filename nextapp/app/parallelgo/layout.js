
/*
 layout.js 에서 폴더의 변수처리
현재폴더 / @modal 폴더
@modal : 폴더명
@modal : {modal} 로 처리
    @modal/default.jsx 페이지필요(기본페이지)

parallelgo
    ┕ @modal
        ┕ (.)[aid] : 폴더
            ┕ page.jsx   :: 인터셉터(가로채기)  화면
    ┕[aid] : 폴더
            ┕ page.jsx   :: 실제 보여질 화면


    parallelgo/@modal/(.)[aid]/page.jsx   :: 가로채는 역할--> parallelgo/[aid]/page.jsx



    /// 접근 url : 'parallelgo/1234'  :: 일반 동적라우팅 parallelgo/[aid]/page.jsx

    parallelgo/@modal/(.)[aid]/page.jsx 이게 없으면 정상적으로 parallelgo/[aid]/page.jsx  로 진입 (병렬처리가 없음) 


    parallelgo/@modal/(.)[aid]/page.jsx 이게 존재하면 parallelgo/[aid]/page.jsx을 가로채기 하여
    @modal > default.jsx를   parallelgo/layout.jsx의 {modal} 에 결합하여 사용할 수 있도록 병렬 결합함 

    --- 결과 형태

    [aid]/page.jsx 입니다.  {children}  parallelgo/@modal/(.)[aid]/page.jsx  -> parallelgo/[aid]/page.jsx
    modal 기본페이지입니다.  {modal}      parallelgo/@modal/default.jsx

*/
function qwer({children, modal}){

    return <>
        {children}  
        {modal}    
    </>
}

export default qwer;