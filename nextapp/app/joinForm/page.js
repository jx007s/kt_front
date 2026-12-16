"use client"
import React, { useState } from 'react';


function page(props) {

    const [aid, setAid] = useState("")
    const [age, setAge] = useState(0)
    const [marriage, setMarriage] = useState(false)

    function submitGo(e){
        e.preventDefault()
        console.log("submitGo 실행")

        e.target.submit() //실제 전송 -- 실무에서는 거의 하지 않음
    }

    return (
        <>
          <h2>폼 GET 입니다</h2>
          <form onSubmit={submitGo} action="/joinReg">
                <fieldset>
                    <label>aid <input value={aid} name="aid" onChange={(e)=>setAid(e.target.value)}/></label>
                </fieldset>
                <fieldset>
                    <label>나이 <input value={age} name="age" onChange={(e)=>setAge(e.target.value)}/></label>
                </fieldset>
                <fieldset>
                    결혼
                    <label><input type="radio" name="marriage" value={true} onClick={()=>setMarriage(true)}/>기혼</label>
                    <label><input type="radio" name="marriage" value={true} onClick={()=>setMarriage(false)}/>미혼</label>
                </fieldset>
                <button>전송</button>
          </form>


          <h2>폼 POST 입니다</h2>
          <form onSubmit={submitGo} action="/joinReg2">
                <fieldset>
                    <label>aid <input value={aid} name="aid" onChange={(e)=>setAid(e.target.value)}/></label>
                </fieldset>
                <fieldset>
                    <label>나이 <input value={age} name="age" onChange={(e)=>setAge(e.target.value)}/></label>
                </fieldset>
                <fieldset>
                    결혼
                    <label><input type="radio" name="marriage" value={true} onClick={()=>setMarriage(true)}/>기혼</label>
                    <label><input type="radio" name="marriage" value={true} onClick={()=>setMarriage(false)}/>미혼</label>
                </fieldset>
                <button>전송</button>
          </form>
        </>
    );
}

export default page;