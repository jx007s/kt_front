import React from 'react';
import CapsuleExamForm from './CapsuleExamForm';
import CapsuleExam from './CapsuleExam';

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

    function addStud(st:CapsuleExam){
        console.log(`CapsuleExamGo.addStud() 실행 : ${st}`)

    }


    return (
        <>
          <h2>CapsuleExamGo 입니다</h2>  
          <CapsuleExamForm onAddStud={addStud}/>
        </>
    );
}

export default CapsuleExamGo;