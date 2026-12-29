import React from 'react';
import CapsuleExam from './CapsuleExam';
import CapsuleExamOne from './CapsuleExamOne';

interface CapsuleExamListProps{
    stArr:CapsuleExam[]             // 시험목록
    onView:(view:string)=>void      // 화면변경함수
}

function CapsuleExamList({stArr,onView}:CapsuleExamListProps) {

    //console.log(`CapsuleExamList 실행 ${stArr}`)

    return (
        <>
            <h3>목록입니다</h3> 
            <section>
                {
                    stArr.map((vv,i)=><CapsuleExamOne key={i} vv={vv}/>)
                }
                <button onClick={()=>onView('write')}>추가</button>
            </section> 
        </>
    );
}

export default CapsuleExamList;