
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
    page.jsx
        Link 실행위치


    parallelgo/@modal/(.)[aid]/page.jsx   :: 가로채는 역할--> parallelgo/[aid]/page.jsx
    Link로 인한 접근시에만 가로채기 실행 , 새로고침이나  URL 에 직접 주소 입력시에는 가로채기 안함



    /// 접근 url : 'parallelgo/1234'  :: 일반 동적라우팅 parallelgo/[aid]/page.jsx
    parallelgo/@modal/(.)[aid]/page.jsx 이게 없으면 정상적으로 parallelgo/[aid]/page.jsx  로 진입 (병렬처리가 없음) 
    @modal/default.jsx 로 진입


    parallelgo/@modal/(.)[aid]/page.jsx 이게 존재하면 parallelgo/[aid]/page.jsx을 가로채기 하여 parallelgo/layout.jsx의 {modal} 에 결합하여 사용할 수 있도록 병렬 결합함 


    ----> 전제조건 : 
       Link로 실행해야한다. 
       Link의 root가(실행파일을 기준으로) 인터셉터해야 한다.
            app/page.js 가 아닌 app/parallelgo/page.js 에서 Link 실행


    [[ 최종페이지 ]]            
    app/layout 입니다                           ----->  app/layoout.js
    parallelgo Page 이지롱                      ----->  app/parallelgo/page.js  
    parallelgo/1234parallelgo/김수현천재        ----->  app/parallelgo/page.js  
    모달 jsx 입니다. 1234                               ----->  parallelgo/[aid]/page.jsx -> app/parallelgo/@modal/(.)[aid]/page.jsx (이 페이지가 없으면 app/parallelgo/@modal/default.js 실행)


    ========================================

    [[url 직접입력 : 인터셉터 안한 상태]]
    app/layout 입니다
    [aid]/page.jsx 입니다. 1234
    modal 기본페이지입니다.

    인터셉터 라우트 표기법 : 
        현재폴더기준 (.)
        한단계위 상위폴더 기준(..)
        루트(프로젝트최상위) 폴더기준(...)


    시험 : 학생목록-> 인터셉터를 이용하여 학생개별정보를 페이지에서 보이도록  구현하세요

*/
function qwer({children, modal}){

    return <>
        {children}  
        {modal}    
    </>
}

export default qwer;