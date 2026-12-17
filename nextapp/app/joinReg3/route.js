import { NextResponse } from "next/server"
import {writeFile} from "node:fs/promises"  
export async function POST(request){
    const frmData = await request.formData()
    console.log(frmData)
      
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

    

    return NextResponse.redirect(
         new URL(directURL, request.url),
         {status:303}
    )
}


