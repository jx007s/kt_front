import { NextResponse } from "next/server";
import {readFile} from "node:fs/promises"  //파일읽기



export async function GET(request){
      
    console.log(`downgo/api/GET 실행`)

    // 읽어들일 파일 경로
    const readPath = `${process.cwd()}/public/fff/aaa.txt`

    // 파일내용을 읽어와 buffer 에 저장
    const buffer = await readFile(readPath)

    console.log(buffer)


   
    return new NextResponse(
        buffer,
        {
            status:200,
            headers:{
                "Content-Type":"application/octet-stream",
                "Content-Disposition":'attachment; filename=aaa.txt',
                "Content-Length":String(buffer.length)
            }  
        }
    )

}