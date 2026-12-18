"use client"
import React, { useState } from 'react';

function page(props) {

    // 전송 : 바이너리 데이터
    // 수신 : 바이너리 데이터
    async function down(){
        await fetch('/downgo/api' )
    }

    return (
        <>
          <h2>downgo 입니다</h2>
          
          <button onClick={()=>down()}>파일받기</button>  
        </>
    );
}

export default page;