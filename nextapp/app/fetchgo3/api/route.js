import { NextResponse } from "next/server";
import {readFile} from "node:fs/promises"  //파일읽기


// 수신 : form을 생성하여 보낼데이터 각각 입력
// 전송 : json 문자열
export async function POST(request){
   
    const dd = await request.formData()
    //console.log(dd)     //formData 받기

    console.log(`fetchgo3/api/POST 실행 ${dd.get("email")},  ${dd.get("tel")}`)

   
    return NextResponse.json(
        {aid:'bbb', age:34,marriage:true},
        {status:201}
    )

}

// 수신 : form을 생성하여 form 태그 입력
// 전송 : json 문자열 
export async function PUT(request){
   
    const dd = await request.formData()
    const upfile = dd.get("upfile")
    console.log(dd)     //formData 받기
    

    console.log(`fetchgo3/api/PUT 실행 ${dd.get("addr1")},  ${dd.get("addr2")},  ${upfile.name}`)

   
    return NextResponse.json(
        {aid:'bbb', age:34,marriage:true},
        {status:201}
    )

}


// 수신 : 일반 문자열
// 전송 : 일반 문자열
export async function DELETE(request){
   
    const tt = await request.text()  //일반 문자열 받기
    console.log(`fetchgo3/api/DELETE 실행 ${tt}`)

   
    return new NextResponse(
        "엄마상어 뚜루루뚜루",
        {
            status:201,
            headers:{"Content-Type":"text/plain;charset=utf-8"}  
        }
    )

}

// 수신 : 바이너리 데이터
// 전송 : 바이너리 데이터
export async function PATCH(request){
   
    //const tt = await request.text()  //일반 문자열로 받을 수 있으나 이미지 정보 일 경우 알아보기 힘듬
    const arr = await request.arrayBuffer()
    
                                                    // 송신 [56,100,107,90,54]) 
    //console.log(arr)  // ArrayBuffer { [Uint8Contents]: <38 64 6b 5a 36>, [byteLength]: 5 }
                        // 16진수
    const buf = Buffer.from(arr)
    console.log(buf)    // <Buffer 38 64 6b 5a 36>  16진수
    console.log(`buf : ${buf[0]}, ${buf.length}`)    // 56(10진수), 5
    
    console.log(`fetchgo3/api/PATCH 실행`)

    // 읽어들일 파일 경로
    const readPath = `${process.cwd()}/public/fff/aaa.txt`

    // 파일내용을 읽어와 buffer 에 저장
    const buffer = await readFile(readPath)

    console.log(buffer)


   
    return new NextResponse(
        buffer,
        {
            status:201,
            headers:{"Content-Type":"application/octet-stream"}  
        }
    )

}