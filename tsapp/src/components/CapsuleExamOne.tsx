import React from 'react';
import CapsuleExam from './CapsuleExam';
import style from './mmm/examone.module.scss'

interface CapsuleExamOneProps{
    vv:CapsuleExam
}

function CapsuleExamOne({vv}:CapsuleExamOneProps) {
    //console.log(`CapsuleExamOne : ${vv.toString()}`)
    console.log(vv)
    return (
        
        <article className={style.mm}>
            <div>{vv.pname}</div>
            <div>{vv.getKor()}</div>
            <div>{vv.getEng()}</div>
            <div>{vv.getMat()}</div>
            <div>{vv.getTot()}</div>
            <div>{vv.getAvg()}</div>
            
        </article>
    );
}

export default CapsuleExamOne;