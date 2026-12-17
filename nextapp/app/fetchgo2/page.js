"use client"
import React, { useState } from 'react';

function page(props) {

    const [res, setRes] = useState("")
    const [statusCode, setStatusCode] = useState("")
    const [errMsg, setErrMsg] = useState("")

    async function ajaxGo(method){
        //console.log("ajaxGo 실행")

        // method 를 지정하지 않으면 GET으로 요청
        // endpoint(도착지) : '/fetchgo/api'
        // 옵션 : {method}  ==> method가 변수인 경우 {키(변수명):값(변수값)}
        let option = { method }
        if(method!="GET"){
            // option["headers"] ={"content-Type":"application/json"}

            // option["body"] = {              // POST 형태로 route.js 에 요청할 데이터
            //     email:"네이버",
            //     tel:"010-1234-5678"
            // }

            let jsonT = JSON.stringify({              // POST 형태로 route.js 에 요청할 데이터
                email:"네이버",
                tel:"010-1234-5678"
            })

            option={...option,
                headers:{"content-Type":"application/json"},
                body:jsonT
            }
        }
        /*GET이 아닌경우
        option = {
            method,
            headers:{"content-Type":"application/json"}
            body:{              // POST 형태로 route.js 에 요청할 데이터
                email:"네이버",
                tel:"010-1234-5678"
            }
        }
        */

        console.log(option)
        const rr = await fetch(
            '/fetchgo2/api?pid=aaa&pw=1234',  //pid=aaa&pw=1234' 이건 URL로 요청하는 데이터
            option
        )
        //console.log(rr)  route.js 로부터 응답받은 데이터
        //console.log(rr.status)  //status
        setStatusCode(rr.status)
        //console.log(rr.ok)
        if(!rr.ok){
            setErrMsg("ajaxGo() 요청 실패")
        }else{
            const dd = await rr.json()  //서버에서 보낸 결과
            //console.log(dd)  
            // JSON.stringify() JSON 객체를 문자열로 변환
            //console.log(`dd : ${JSON.stringify(dd)}` )  
            setRes(JSON.stringify(dd))
            setErrMsg("")
        }
        
    }

    return (
        <>
          <h2>fetchgo2 입니다</h2>
          <div>응답코드 : {statusCode}</div>
          <div>응답데이터 : {res}</div>
          <div>에러 : {errMsg}</div>
          <button onClick={()=>ajaxGo("GET")}>GET</button>  
          <button onClick={()=>ajaxGo("POST")}>POST</button>  
          <button onClick={()=>ajaxGo("PUT")}>PUT</button>  
          <button onClick={()=>ajaxGo("PATCH")}>PATCH</button>  
          <button onClick={()=>ajaxGo("DELETE")}>DELETE</button>  
          
        </>
    );
}

export default page;