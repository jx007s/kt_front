import React from 'react';
import './Exam.css';

function Exam(props) {
    let {pname, jum} = props.data

    let tot = 0
    for (const j of jum) {
        tot += j
    }
    let avg = tot / jum.length
    let grade = "가가가가가가양미우수"[(avg-avg%10)/10]

    return (
        <section>
            <div>{pname}</div>
            {jum.map((j,i)=><div key={i}>{j}</div>)}
            <div>{tot}</div>
            <div>{avg}</div>
            <div>{grade}</div>
        </section>
    );
}

export default Exam;