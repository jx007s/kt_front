"use client"
import React, { useState } from 'react';

function page(props) {

    const [res, setRes] = useState("")
    const [statusCode, setStatusCode] = useState("")
    const [errMsg, setErrMsg] = useState("")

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
            const dd = await rr.json()  //서버에서 보낸 결과
        
            setRes(JSON.stringify(dd))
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
        </>
    );
}

export default page;