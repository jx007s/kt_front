import { NextResponse } from "next/server"
import {writeFile} from "node:fs/promises"  
export async function POST(request){
    const frmData = await request.formData()
    console.log(frmData)
      
    let aid = frmData.get("aid")
    console.log(`aid : ${aid}`)
    
    //let upfile = frmData.get("upfile")  multiple로 여러개를 선택해도 1개만 선택되어 처리됨
    let upfileArr = frmData.getAll("upfile") //multiple로 여러개 선택한 이미지 정보를 배열로 리턴
    //console.log(upfileArr)
    // 업로드된 파일정보

    // 모두 이미지인지 확인결과 받을 변수
    let imgchk = true

    //이미지인지 확인
    for(const i in upfileArr){
        const upfile = upfileArr[i]
        console.log(`upfileArr[${i}] ----------`)
        console.log(`이름 : ${upfile.name}`)
        console.log(`크기 : ${upfile.size}`)
        console.log(`타입 : ${upfile.type}`)
        console.log(`마지막수정날짜 : ${upfile.lastModified}`)

        //imgchk = false //이미지가 아니다
    }

    let directURL = "/joinReg3/fail"

    if(imgchk){ //모두다 이미지 파일이다

        //리다이렉팅 경로
        //결과 보여줄 쿼리문 작성
        const qqq = new URLSearchParams({
            aid : aid
        })

        directURL = `/joinReg3/done?${qqq.toString()}`

         //저장
        for(const i in upfileArr){
            const upfile = upfileArr[i]
            
            // 파일내용 => ArrayBuffer 형태로 저장
            const bbb = await upfile.arrayBuffer()
            // 파일저장 : ArrayBuffer -> Buffer 로 변환
            const buffer = Buffer.from(bbb)

            //각 파일 저장경로 설정
            const saveName = `${process.cwd()}/public/fff/${upfile.name}`
            //각각의 파일저장
            writeFile(saveName ,buffer) // 파일경로, 파일내용(Buffer)
        }
    }
   
    console.log("joinReg3 route 진입")

    

    return NextResponse.redirect(
         new URL(directURL, request.url),
         {status:303}
    )
}

/*
    다중 파일 업로드를 구현하세요
    모든 파일이 이미지 일때만 저장 및 정상 처리
    아닌 경우에는 실패처리하고 다시 입력 폼페이지로 이동

*/
