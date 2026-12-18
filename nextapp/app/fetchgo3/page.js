"use client"
import React, { useState } from 'react';

function page(props) {

    const [res, setRes] = useState("")
    const [statusCode, setStatusCode] = useState("")
    const [errMsg, setErrMsg] = useState("")

    // 전송 : form을 생성하여 보낼데이터 각각 입력
    // 수신 : json 문자열
    async function formGo1(){

        const fd = new FormData() //form 생성
        fd.append("email","aaa@aaa.com")
        fd.append("tel","010-1111-1111")
 
        console.log(fd)
        const rr = await fetch(
            '/fetchgo3/api',{
                method:"POST",
                body: fd
            }  
        )
        setStatusCode(rr.status)
        if(!rr.ok){
            setErrMsg("formGo1() 요청 실패")
        }else{
            const dd = await rr.json()  //서버에서 보낸 결과
        
            setRes(JSON.stringify(dd))
            setErrMsg("")
        }
    }

    // 전송 : form을 생성하여 form 태그 입력
    // 수신 : 일반 문자열 
    async function formGo2(e){
        e.preventDefault()  // action으로 지정한 페이지로 이동 금지


        const fd = new FormData(e.currentTarget) //현재 form태그를 가져와 생성
        
        console.log(fd)
        const rr = await fetch(
            '/fetchgo3/api',{
                method:"PUT",
                body: fd
            }  
        )
        setStatusCode(rr.status)
        if(!rr.ok){
            setErrMsg("formGo2() 요청 실패")
        }else{
            const dd = await rr.text()  // JSON 문자열을 일반 문자열로 처리
        
            setRes(dd)
            setErrMsg("")
        }
    }


    // 전송 : 일반 문자열
    // 수신 : 일반 문자열
    async function textGo(){
      
        //문자열로보내기
        const rr = await fetch(
            '/fetchgo3/api',{
                method:"DELETE",
                headers:{"Content-Type":"text/plain;charset=utf-8"},
                body: "아기상어 뚜루루뚜루"
            }  
        )
        setStatusCode(rr.status)
        if(!rr.ok){
            setErrMsg("textGo() 요청 실패")
        }else{
            const dd = await rr.text()  //문자열로 받기
        
            setRes(dd)
            setErrMsg("")
        }
    }

    // 전송 : 바이너리 데이터
    // 수신 : 바이너리 데이터
    async function bytesGo(){
      
        //바이너리 데이터로보내기 :: 모든 데이터의 종류 8bit(1byte)의 buffer 형태로 전송
        const arr = new Uint8Array([56,100,107,90,54]) // 10진수
        console.log(arr)

        const rr = await fetch(
            '/fetchgo3/api',{
                method:"PATCH",
                headers:{"Content-Type":"application/octet-stream"},
                body: arr
            }  
        )
        setStatusCode(rr.status)
        if(!rr.ok){
            setErrMsg("textGo() 요청 실패")
        }else{
            const dd = await rr.text()  //문자열로 받기
        
            setRes(dd)
            setErrMsg("")
        }
    }

    return (
        <>
          <h2>fetchgo3 입니다</h2>
          <div>응답코드 : {statusCode}</div>
          <div>응답데이터 : {res}</div>
          <div>에러 : {errMsg}</div>
          <button onClick={()=>formGo1()}>formGo1</button>  

          <form onSubmit={formGo2} encType='multipart/form-data'>
              <fieldset>기본주소 <input name="addr1"/></fieldset>
              <fieldset>상세주소 <input name="addr2"/></fieldset>
              <fieldset>
                    <label>파일 <input  name="upfile" type='file'/></label>
              </fieldset>
              <button type='submit'>formGo2</button>
          </form>
          <button onClick={()=>textGo()}>textGo</button>  
          <button onClick={()=>bytesGo()}>bytesGo</button>  
        </>
    );
}

export default page;