import { NextResponse } from "next/server";

// GET 방식으로 요청시 응답
// http://localhost:3000/fetchgo/api
export function GET(request){
    // request.nextUrl : 요청정보
    const {searchParams} = request.nextUrl  // URL 에 기재된 쿼리
    console.log(request.nextUrl.searchParams)
    console.log(`fetchgo2/api/GET 실행 ${searchParams.get("pid")}, ${searchParams.get("pw")}`)

    //2개의 매개변수를 받아 json 형태로 리턴
    // 데이터 : {aid:'aaa', age:23,marriage:false}
    // 전송코드 : {status:201}
    return NextResponse.json(
        {aid:'aaa', age:23,marriage:false},
        {status:201}
    )
}

export async function POST(request){
    const {searchParams} = request.nextUrl  // request.nextUrl => props 와 유사기능
    console.log(request.nextUrl.searchParams)

    const dd = await request.text() //body 로 보낸데이터 받기
    console.log(dd)     //json 형태의 문자열

    const bodyData = JSON.parse(dd) //문자열 -> JSON 으로 변환
                        //    parse() <---->  format()
                        //    데이터           문자열
    console.log(bodyData.email)
    console.log(bodyData.tel)
    

    console.log(`fetchgo2/api/POST 실행`)

    //2개의 매개변수를 받아 json 형태로 리턴
    // 데이터 : {aid:'aaa', age:23,marriage:false}
    // 전송코드 : {status:201}
    return NextResponse.json(
        {aid:'bbb', age:34,marriage:true},
        {status:201}
    )

}

export async function PUT(request){
    const {searchParams} = request.nextUrl
    console.log(request.nextUrl.searchParams)

    const dd = await request.text() //body 로 보낸데이터 받기
    console.log(dd)     //json 형태의 문자열

    const bodyData = JSON.parse(dd) //문자열 -> JSON 으로 변환
                        //    parse() <---->  format()
                        //    데이터           문자열
    console.log(bodyData.email)
    console.log(bodyData.tel)
    

    console.log(`fetchgo2/api/PUT 실행`)

    return NextResponse.json(
        {aid:'ccc', ban:1, no:32},
        {status:201}
    )

}

export async function PATCH(request){
    const {searchParams} = request.nextUrl
    console.log(request.nextUrl.searchParams)

    const dd = await request.text() //body 로 보낸데이터 받기
    console.log(dd)     //json 형태의 문자열

    const bodyData = JSON.parse(dd) //문자열 -> JSON 으로 변환
                        //    parse() <---->  format()
                        //    데이터           문자열
    console.log(bodyData.email)
    console.log(bodyData.tel)

    console.log(`fetchgo2/api/PATCH 실행`)

    return NextResponse.json(
        {aid:'ddd', jum:[45,67,89]},
        {status:201}
    )

}

export async function DELETE(request){
    const {searchParams} = request.nextUrl
    console.log(request.nextUrl.searchParams)

    const dd = await request.text() //body 로 보낸데이터 받기
    console.log(dd)     //json 형태의 문자열

    const bodyData = JSON.parse(dd) //문자열 -> JSON 으로 변환
                        //    parse() <---->  format()
                        //    데이터           문자열
    console.log(bodyData.email)
    console.log(bodyData.tel)

    console.log(`fetchgo2/api/DELETE 실행`)

    return NextResponse.json(
        {aid:'eee', age:44,marriage:true},
        {status:201}
    )

}