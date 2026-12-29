import React, { useState } from 'react';

import CapsuleExam from './CapsuleExam';

interface CapsuleExamFromProps{ //props를 받기 위한 타입을 interface로 정의

    // 함수를 타입형태로 선언(함수 정의부가 아니다) => 함수를 변수형태로 받는다
    onAddStud:(st:CapsuleExam)=>void

    onView:(view:string)=>void      // 화면변경함수
}


//function CapsuleExamForm({onAddStud}) { //onAddStud : 타입(자료형)이 없다

// CapsuleExamFromProps 인터페이스로 props를 매개변수 타입으로 지정
function CapsuleExamForm({onAddStud, onView}:CapsuleExamFromProps) { //onAddStud : CapsuleExamFromProps의 멤버
    const [pname, setPname] = useState("")
    const [kor, setKor] = useState("")
    const [eng, setEng] = useState("")
    const [mat, setMat] = useState("")

    function submitGo(e:React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        //console.log('submitGo 실행')
        let myExam = new CapsuleExam(pname, kor, eng,mat)
        //console.log(`myExam : ${myExam}`)
        onAddStud(myExam)     //props로 전달받은 함수 실행 ==> 부모 컴포넌트의 함수 실행
    }

    return (
        <>
          <h3>입력폼</h3>
          <form onSubmit={submitGo}>
            <fieldset>
                <label htmlFor="pname">이름</label>
                <input id="pname" value={pname} onChange={(e)=>setPname(e.target.value)}/>
            </fieldset>
            <fieldset>
                <label htmlFor="kor">국어</label>
                <input id="kor" value={kor} onChange={(e)=>setKor(e.target.value)}/>
            </fieldset>
            <fieldset>
                <label htmlFor="eng">영어</label>
                <input id="eng" value={eng} onChange={(e)=>setEng(e.target.value)}/>
            </fieldset>
            <fieldset>
                <label htmlFor="mat">수학</label>
                <input id="mat" value={mat} onChange={(e)=>setMat(e.target.value)}/>
            </fieldset>
            <fieldset>
                <button type='submit'>등록</button>
                
            </fieldset>
          </form>
            <button onClick={()=>onView('list')}>목록으로</button>
          
        </>
    );
}

export default CapsuleExamForm;