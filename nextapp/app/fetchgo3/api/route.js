import { NextResponse } from "next/server";


export async function POST(request){
   
    const dd = await request.formData()
    //console.log(dd)     //formData 받기

    console.log(`fetchgo3/api/POST 실행 ${dd.get("email")},  ${dd.get("tel")}`)

   
    return NextResponse.json(
        {aid:'bbb', age:34,marriage:true},
        {status:201}
    )

}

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
