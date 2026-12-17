import { NextResponse } from "next/server";

// GET 방식으로 요청시 응답
// http://localhost:3000/fetchgo/api
export function GET(request){

    console.log(`fetchgo/api/GET 실행`)

    //2개의 매개변수를 받아 json 형태로 리턴
    // 데이터 : {aid:'aaa', age:23,marriage:false}
    // 전송코드 : {status:201}
    return NextResponse.json(
        {aid:'aaa', age:23,marriage:false},
        {status:201}
    )
}

export function POST(request){

    console.log(`fetchgo/api/POST 실행`)

    //2개의 매개변수를 받아 json 형태로 리턴
    // 데이터 : {aid:'aaa', age:23,marriage:false}
    // 전송코드 : {status:201}
    return NextResponse.json(
        {aid:'bbb', age:34,marriage:true},
        {status:201}
    )

}

export function PUT(request){

    console.log(`fetchgo/api/PUT 실행`)

    return NextResponse.json(
        {aid:'ccc', ban:1, no:32},
        {status:201}
    )

}

export function PATCH(request){

    console.log(`fetchgo/api/PATCH 실행`)

    return NextResponse.json(
        {aid:'ddd', jum:[45,67,89]},
        {status:201}
    )

}

export function DELETE(request){

    console.log(`fetchgo/api/DELETE 실행`)

    return NextResponse.json(
        {aid:'eee', age:44,marriage:true},
        {status:201}
    )

}