import { NextResponse } from "next/server"
import {writeFile} from "node:fs/promises"   // fs:파일관련함수

// NextResponse  : new Response 와 유사, 기능이 더 많음
                    // 응답객체 - 클라이언트에게 전달하는 내용들을 처리

/*  route.js 와 page.js 는 동시에 같이 있을 수 없다
 route.js - POST 와 같은 응답 이후 처리 
      ==> 화면 처리가 필요한 경우 Redirect하거나 화면 처리를 별도로 해야 한다
 page.js - 화면처리
*/
// 함수명 : POST - method : post 일때 응답
export async function POST(request){
    const frmData = await request.formData()
    console.log(frmData)
        /*
        FormData {
        aid: 'gfege',
        age: '32',
        upfile: File {   // 파일관련 정보
            size: 431463,
            type: 'image/jpeg',
            name: 'KakaoTalk_20230811_164541880.jpg',
            lastModified: 1797398141769
        },
        marriage: 'true'
        }
        */


    //console.log(frmData.aid)
    let aid = frmData.get("aid")
    let upfile = frmData.get("upfile")

    console.log(`aid : ${aid}`)
    //console.log(upfile)
    // 업로드된 파일정보
    console.log(`upfile 이름 : ${upfile.name}`)
    console.log(`upfile 크기 : ${upfile.size}`)
    console.log(`upfile 타입 : ${upfile.type}`)
    console.log(`upfile 마지막수정날짜 : ${upfile.lastModified}`)

    // 파일내용 => ArrayBuffer 형태로 저장
    const bbb = await upfile.arrayBuffer()
    // 파일저장 : ArrayBuffer -> Buffer 로 변환
    const buffer = Buffer.from(bbb)

    console.log(`upfile 파일실제 내용 : ${bbb}`)
    console.log(bbb)
    console.log("------------------")
    console.log(buffer)
    //파일저장
    //절대경로로 사용해야 저장
    //const saveName = `E:/public/kt_2026_11/kt_front/nextapp/public/fff/${upfile.name}`
    //프로젝트 기반 경로 사용 불가
    //const saveName = `/public/fff/${upfile.name}`
    console.log(process.cwd()) // E:\public\kt_2026_11\kt_front\nextapp  현재 프로젝트 경로


    //리다이렉팅 경로 - 실패시 경로
    let directURL = `/joinReg2/fail`

    if(true){  //파일체크 정상이라면 
        //파일 저장경로 설정
        const saveName = `${process.cwd()}/public/fff/${upfile.name}`
        //파일저장
        writeFile(saveName ,buffer) // 파일경로, 파일내용(Buffer)

        //결과 보여줄 쿼리문 작성
        const qqq = new URLSearchParams({
            aid : aid
        })

        //성공시 리다이렉팅 경로
        directURL = `/joinReg2/done?${qqq.toString()}`
    }
    
    console.log("joinReg2 route 진입")

    /*
    //return new Response(null, {status:204})
    // 페이지 화면을 보여주지 않고 상태코드를 204로 처리
    const ttt = `<!DOCTYPE html>
                <html lang="en">
                <head>
                <meta charset="UTF-8">
                <body>
                <script>
                    alert('등록되었지롱')
                    //history.back() // 이전 화면으로 돌아가기
                </script>
                </body>
                </html>
                `

// 문자열을 만들어 리턴

    return new Response(ttt,{
        status:200,
        headers:{"Content-Type":"text/html; charset=utf-8"}
    })
*/

    

    //redirect - 다른 페이지로 이동
    // new URL - 이동할 주소 정보를 생성
            //  "/joinReg2/done" : 클라이언트에게 이동하라고 지시하는 주소
            //   request.url : 현재 요청된 주소
             //     --> 이전 주소를 검사하여 접근정책에 위배되는지 확인함
             //  status:303 : 클라이언트에게 현재 상태를 리다이렉트 한다는 것으로 알려줌


    

    return NextResponse.redirect(
         new URL(directURL, request.url),
         {status:303}
    )
}

/*
    POST 방식만 할 것
    examForm -> examReg -> examDone


    이미지 업로드시에만 done 진입
    이미지가 아닌 겨우 fail 에서 경고 메세지 확인후 다시 업로드 유도

*/

