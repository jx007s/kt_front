import React from 'react';
import Exam from './Exam';

function ExamList(props) {
    // 5명의 이름,국어,영어,수학,총점,평균,등급 
    let studs = [
        {pname:"박보검", jum:[77,79,72]},
        {pname:"박금검", jum:[67,69,62]},
        {pname:"박은검", jum:[97,99,92]},
        {pname:"박주검", jum:[57,59,52]},
        {pname:"박조검", jum:[87,89,82]}
    ]

    return (
        <div>
            <h2>ExamList입니다</h2>
            <main>
                {studs.map((v,i)=><Exam data={v} key={i}/>)}
            </main>
            
        </div>
    );
}

export default ExamList;