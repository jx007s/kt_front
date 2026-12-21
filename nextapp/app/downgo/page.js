"use client"
import React, { useState } from 'react';
import Link from 'next/link';

function page(props) {

    // 전송 : 바이너리 데이터
    // 수신 : 바이너리 데이터
    async function down(){
        const rr = await fetch('/downgo/api',{
            method:"GET",
            cache: "no-store"
        })

        const disposition = rr.headers.get("Content-Disposition")
        //const pos = disposition.indexOf("filename=")
        //const filename = disposition.slice(pos+"filename=".length)
        //console.log(filename)
        const utf8nn = disposition.match(/filename\*=UTF-8''([^;]+)/i)
        let filename = decodeURIComponent(utf8nn[1])  // encoding 글자 -> 평서문
        console.log(filename)
        /*
        // blob() : 바이너리 데이터 응답 수신
        const blob = await rr.blob()
        //console.log(blob)
        
        // 내용 문자열로 가져오기 (내용이 텍스트일때만 가능)
        const content = await blob.text()
        console.log(content)

        // 브라우저를 새로 생성하고 데이터를 넣음
        const objURL = URL.createObjectURL(blob)
        const atag = document.createElement('a')  // a 태그 생성
        atag.href = objURL // a 태그를 이용하여 접근토록 함
        atag.download = filename
        document.body.appendChild(atag)
        atag.click()    //a 태그 클릭-->  저장 유도
        atag.remove()   //a 태그 제거
        URL.revokeObjectURL(objURL) //브라우저 해제
        */


    }

    return (
        <>
          <h2>downgo 입니다</h2>
          
          <button onClick={()=>down()}>파일받기</button>  
          <Link href={'/downgo/api'}>파일받기2</Link>
        </>
    );
}

export default page;