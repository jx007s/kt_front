"use client"
import React, { useState } from 'react';

function page(props) {

    const [res, setRes] = useState("")
    const [statusCode, setStatusCode] = useState("")
    const [errMsg, setErrMsg] = useState("")

    async function getGo(){
        console.log("getGo 실행")

        // method 를 지정하지 않으면 GET으로 요청
        const rr = await fetch('/fetchgo/api')
        //console.log(rr)
        //console.log(rr.status)  //status
        setStatusCode(rr.status)
        console.log(rr.ok)  // 응답받은 결과가 정상인지
        if(!rr.ok){
            setErrMsg("getgo() 요청 실패")
        }
        const dd = await rr.json()  //서버에서 보낸 결과
        //console.log(dd)  
        // JSON.stringify() JSON 객체를 문자열로 변환
        console.log(`dd : ${JSON.stringify(dd)}` )  
        setRes(JSON.stringify(dd))
        setErrMsg("")
    }

    async function getGo2(){
        console.log("getGo2 실행")

        // method 를 지정하지 않으면 GET으로 요청
        const rr = await fetch('/fetchgo1234/api')
        //console.log(rr)
        setStatusCode(rr.status)
        console.log(rr.ok)
        if(!rr.ok){
            setRes("")
            setErrMsg("getgo2() 요청 실패")
        }
        
    }


    async function postGo(){
        console.log("postGo 실행")

        // method 를 지정하지 않으면 GET으로 요청
        // endpoint(도착지) : '/fetchgo/api'
        // 옵션 : {method:"POST"}
        const rr = await fetch('/fetchgo/api',{method:"POST"})
        console.log(rr)
        //console.log(rr.status)  //status
        setStatusCode(rr.status)
        console.log(rr.ok)
        if(!rr.ok){
            setErrMsg("postGo() 요청 실패")
        }
        const dd = await rr.json()  //서버에서 보낸 결과
        //console.log(dd)  
        // JSON.stringify() JSON 객체를 문자열로 변환
        console.log(`dd : ${JSON.stringify(dd)}` )  
        setRes(JSON.stringify(dd))
        setErrMsg("")
    }

    async function putGo(){
        console.log("putGo 실행")

        // method 를 지정하지 않으면 GET으로 요청
        // endpoint(도착지) : '/fetchgo/api'
        // 옵션 : {method:"POST"}
        const rr = await fetch('/fetchgo/api',{method:"PUT"})
        console.log(rr)
        //console.log(rr.status)  //status
        setStatusCode(rr.status)
        console.log(rr.ok)
        if(!rr.ok){
            setErrMsg("putGo() 요청 실패")
        }
        const dd = await rr.json()  //서버에서 보낸 결과
        //console.log(dd)  
        // JSON.stringify() JSON 객체를 문자열로 변환
        console.log(`dd : ${JSON.stringify(dd)}` )  
        setRes(JSON.stringify(dd))
        setErrMsg("")
    }

    async function patchGo(){
        console.log("patchGo 실행")

        // method 를 지정하지 않으면 GET으로 요청
        // endpoint(도착지) : '/fetchgo/api'
        // 옵션 : {method:"POST"}
        const rr = await fetch('/fetchgo/api',{method:"PATCH"})
        console.log(rr)
        //console.log(rr.status)  //status
        setStatusCode(rr.status)
        console.log(rr.ok)
        if(!rr.ok){
            setErrMsg("patchGo() 요청 실패")
        }
        const dd = await rr.json()  //서버에서 보낸 결과
        //console.log(dd)  
        // JSON.stringify() JSON 객체를 문자열로 변환
        console.log(`dd : ${JSON.stringify(dd)}` )  
        setRes(JSON.stringify(dd))
        setErrMsg("")
    }

    async function deleteGo(){
        console.log("deleteGo 실행")

        // method 를 지정하지 않으면 GET으로 요청
        // endpoint(도착지) : '/fetchgo/api'
        // 옵션 : {method:"POST"}
        const rr = await fetch('/fetchgo/api',{method:"DELETE"})
        console.log(rr)
        //console.log(rr.status)  //status
        setStatusCode(rr.status)
        console.log(rr.ok)
        if(!rr.ok){
            setErrMsg("deleteGo() 요청 실패")
        }
        const dd = await rr.json()  //서버에서 보낸 결과
        //console.log(dd)  
        // JSON.stringify() JSON 객체를 문자열로 변환
        console.log(`dd : ${JSON.stringify(dd)}` )  
        setRes(JSON.stringify(dd))
        setErrMsg("")
    }

    return (
        <>
          <h2>fetchgo 입니다</h2>
          <div>응답코드 : {statusCode}</div>
          <div>응답데이터 : {res}</div>
          <div>에러 : {errMsg}</div>
          <button onClick={getGo}>get</button>  
          <button onClick={getGo2}>get2</button>
          <button onClick={postGo}>post</button>
          <button onClick={putGo}>put</button>
          <button onClick={patchGo}>patch</button>
          <button onClick={deleteGo}>delete</button>
        </>
    );
}

export default page;