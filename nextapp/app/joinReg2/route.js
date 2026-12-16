/*  route.js 와 page.js 는 동시에 같이 있을 수 없다
 route.js - POST 와 같은 응답 이후 처리 
      ==> 화면 처리가 필요한 경우 Redirect하거나 화면 처리를 별도로 해야 한다
 page.js - 화면처리
*/
// 함수명 : POST - method : post 일때 응답
export async function POST(request){
    const frmData = await request.formData()
    console.log(frmData)
    console.log(frmData.aid)
    console.log("joinReg2 route 진입")

    return new Response(null, {status:204})
    // 페이지 화면을 보여주지 않고 상태코드를 204로 처리
}