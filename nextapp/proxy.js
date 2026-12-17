import {NextResponse} from  'next/server'

export function proxy(request){

    //자동으로 진입
    //서버에서 작동되므로 터미널에서 확인됀다
    
    //const {pathname} = request.nextUrl


    // 정적 앱라우팅
    // 서비스 info ,  gallery, product,  center
    // --> app/서비스/page.js  :: page.js를 자동으로 호출

    // http://localhost:3001/info 입력되었을 경우
    // pathname : /info
    //console.log(`proxy 진입 ${pathname}`)

    /*
    NextResponse  : URL 을 이용한 요청이 있을때 어떻게 응답할 것이지 결정하는 객체
    NextResponse.next()     가로챈 요청을 가려던 페이지나 API 로 진행
    NextResponse.redirect(newURL)       다른 newURL로 진행
    NextResponse.rewrite(newURL)    현재URL은 유지한 체 newURL을 렌더링하여 보여줌
    */

    //return NextResponse.redirect("https://www.naver.com/")
    return NextResponse.next()
}