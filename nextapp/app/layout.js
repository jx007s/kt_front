
/* layout.js 구성 한다

  layout.js -> ???.js  
              대표 페이지 : page.js
              props.children : 하위페이지를 알려주기
              props.children : page.js  

  // <>layout 입니다</>  리엑트와 달리 index.html 이 없음
  최초 layout을 구성해야 한다. app/layout.js
  html 태그의 기본요소를 설정한다.
  하위 컴포넌트들이 결합되어 페이지를 구성

export default function asdfgh(props){
  return(
    
    <html>
      <body>
        <h1>app/layout 입니다</h1>
        <main>{props.children}</main>
      </body>
    </html>

  ); 
}              
*/

export default function asdfgh({children}){
  return(
    // <>layout 입니다</>  리엑트와 달리 index.html 이 없음
    // 최초 layout을 구성해야 한다. app/layout.js
    //  html 태그의 기본요소를 설정한다.

    // /public 은 정적 파일접근 위치
    //  /public/qqq/banner_02.jpg  --> http://localhost:3000/qqq/banner_02.jpg
    <html>
      <head>
        <link rel="stylesheet" href="/ccc/home.css"/>
      </head>
      <body>
        <h1>app/layout 입니다</h1>
        <img src="/qqq/banner_02.jpg"/>
        <main>{children}</main>
      </body>
    </html>

  ); 
}