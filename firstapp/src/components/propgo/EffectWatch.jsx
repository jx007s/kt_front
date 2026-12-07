import React, { useEffect, useState } from 'react';
import './EffectWatch.css'

function EffectWatch(props) {

    const [sec, setSec] = useState(0)
    const [mm, setMM] = useState(0)
    const [hh, setHH] = useState(0)

    /*  리렌더링 하면서 setInveral 이 계속 발생되는 오류 
    const timer = setInterval(()=>{
        setSec(sec+1)  //리렌더링 --> 리렌더링 하면서 setInterval 계속 증가
    }, 1000)
    */

    useEffect(
        ()=>{
            let now = new Date()    //현재시각
            const timer = setInterval(()=>{
            //setSec(sec+1)  //리렌더링 --> 리렌더링 하면서 setInterval 계속 증가

            setHH(now.getHours()%12)       //시
            setSec(now.getSeconds())    //초
            setMM(now.getMinutes())    //초
        }, 1000)

        return ()=>{
            // 리렌더링 하기 전에 timer 삭제
            clearInterval(timer)
        }
    })

    let secDeg = sec * 6
    let mmDeg = mm * 6
    let hhDeg = hh * 30 + (mm/60*30)

    return (
        <>
            <h2>시계입니다</h2>
            <div>sec : {sec}</div>
            <main>
                <div style={{transform:`rotate(${secDeg}deg)`}}></div>
                <div style={{transform:`rotate(${mmDeg}deg)`}}></div>
                <div style={{transform:`rotate(${hhDeg}deg)`}}></div>
            </main>
        </>
    );
}

export default EffectWatch;
/*
    실제 시, 분, 초를 나타내세요
*/