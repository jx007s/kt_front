"use client"
import React  from 'react';


function page(props) {

    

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
                    <label>aid <input  name="aid" /></label>
                </fieldset>
                <fieldset>
                    <label>나이 <input  name="age" /></label>
                </fieldset>
                <fieldset>
                    결혼
                    <label><input type="radio" name="marriage" value="true" />기혼</label>
                    <label><input type="radio" name="marriage" value="false" />미혼</label>
                </fieldset>
                <button>전송</button>
          </form>


          <h2>폼 POST 입니다</h2>
          <form onSubmit={submitGo} action="/joinReg2" method="POST">
                <fieldset>
                    <label>aid <input  name="aid" /></label>
                </fieldset>
                <fieldset>
                    <label>나이 <input  name="age" /></label>
                </fieldset>
                <fieldset>
                    결혼
                    <label><input type="radio" name="marriage" value="true" />기혼</label>
                    <label><input type="radio" name="marriage" value="false" />미혼</label>
                </fieldset>
                <button>전송</button>
          </form>
        </>
    );
}

export default page;