import React, { useState } from 'react';
import CapsuleExamForm from './CapsuleExamForm';
import CapsuleExam from './CapsuleExam';
import CapsuleExamList from './CapsuleExamList';

/*
CapsuleExamGo
    :addStud
        ㄴCapsuleExamForm: props -> onAddStud={addStud} 
                                   {onAddStud}:CapsuleExamFromProps(interface) 
                                   변수(함수):타입
                     ==> 폼 등록
                           .......
                           .......               
                        onAddStud(myExam:CapsuleExam)                    
  addStud(st:CapsuleExam)실행<---------------┘



*/


function CapsuleExamGo() {

    //stArr:CapsuleExam[]  형태로 state  변수 , setter 선언
    const [stArr, setStArr] = useState<CapsuleExam[]>([])
    const [view, setView] = useState('list')


    function addStud(st:CapsuleExam){
        //console.log(`CapsuleExamGo.addStud() 실행 : ${st}`)
        setStArr([...stArr, st])    //기존 시험정보 에 st 추가
        //console.log(`stArr : ${stArr}`)
        setView('list') //추가 후 목록화면으로 변경
    }


    return (
        <>
          <h2>CapsuleExamGo 입니다</h2>  
          {view=='list' && <CapsuleExamList stArr={stArr} onView={setView} />}
          {view=='write' && <CapsuleExamForm onAddStud={addStud} onView={setView}/>}
        </>
    );
}

export default CapsuleExamGo;