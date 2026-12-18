import { NextResponse } from "next/server";
import {readFile} from "node:fs/promises"  //파일읽기

 try {//시도
    console.log('try 1')
    console.log('try 2')
    let a = null
    a.name
    console.log('try 3')
} catch (error) { //try 구간에서 에러일때 catch 진입
    console.log(`에러 발생 ${error.name},  ${error.message}`)
}

export async function GET(request){
      
    console.log(`downgo/api/GET 실행`)

    

    let filename = 'aaa.txt'
    filename = '장수풍뎅이.txt'

    try {
        // 읽어들일 파일 경로
        const readPath = `${process.cwd()}/public/fff/${filename}`

        // 파일내용을 읽어와 buffer 에 저장
        const buffer = await readFile(readPath)

        console.log(buffer)   


        /// 파일명 한글 처리 시작
        const asciiFallback = filename.replace(/[^\x20-\x7E]/g,'_')
        // replace : 바꿔치는 함수
        // ASCII 가 아닌 것을 밑줄로 바꿀 대체 파일명 : 장수풍뎅이.txt-> _____.txt
        const encName = encodeURIComponent(filename)
        //  %EC%9E%A5%EC%88%98%ED%92%8D%EB%8E%85%EC%9D%B4.txt

        console.log(`${asciiFallback} , ${encName}`)

        let dd =`attachment; filename=${asciiFallback}; filename*=UTF-8''${encName}`
        console.log(dd) 
        /// 파일명 한글 처리 끝
        return new NextResponse(
            buffer,
            {
                status:200,
                headers:{
                    "Content-Type":"application/octet-stream",
                    "Content-Disposition":dd,
                    "Content-Length":String(buffer.length)
                }  
            }
        )
    } catch (error) {//에러가 발생한 경우 리턴 데이터
        return NextResponse.json({error:"파일에러"},{status:404})
    }
    

}


/*
"Content-Type":"application/octet-stream",                  ::내용형식
"Content-Disposition":'attachment; filename=aaa.txt',       :
:: Content-Disposition : attachment 다운로드로 처리
"Content-Length":String(buffer.length)                      : 내용크기

*/