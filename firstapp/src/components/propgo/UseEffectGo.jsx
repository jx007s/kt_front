import React, { useEffect, useState} from 'react';

function UseEffectGo(props) {

    const [cnt, setCnt] = useState(0)
    const [pname, setPname] = useState('아기상어')
    const [marriage, setMarriage] = useState(true)
    const [level, setLevel] = useState("보통")

    function myUse(){

        console.log(`useEffect 에 의해 자동실행 myUse() ${cnt} ${pname} ${marriage}`)
    }

    // setCnt():리렌더링 -> useEffect(리렌더링감시) -> myUse() 실행
    // 렌더링(or 리렌더링) 시점에서 자동으로 실행
    useEffect(myUse)   //모든 리렌더링에 반응

    useEffect(()=>{
        console.log(`useEffect 최초1회만 실행 ${cnt} ${pname} ${marriage}`)
    },[])  // [] 안에 아무것도 없음 -- 변화내용을 확인하지 않음

    useEffect(()=>{
        // 리렌더링 후 : cnt 값 변화 후
        //cnt *= 5
        console.log(`useEffect cnt 변화시 실행 ${cnt} ${pname} ${marriage}`)
        //setLevel('변경')
        if(cnt > 10){
            setLevel('초과')
        }else{
            setLevel('보통')
        }

        return ()=>{
            // 리렌더링 되기 전 실행 cnt 값 변화 전
            //cnt *= 5
            console.log(`cleanup : cnt 변화시 실행 ${cnt} ${pname} ${marriage}`)
        }
    },[cnt])


    return (
        <div>
            <h1>UseEffectGo</h1>
            <div>cnt : {cnt} {level}</div>
            <div>pname : <input type="text" value={pname} 
                            onChange={(e)=>setPname(e.target.value)}/>
            </div>

            <div>marriage : <input type="radio" name="marraige" checked={marriage} 
                            onChange={(e)=>setMarriage(true)}/> 기혼
                            <input type="radio" name="marraige" checked={!marriage} 
                            onChange={(e)=>setMarriage(false)}/> 미혼
            </div>
            
            <button onClick={()=>setCnt(cnt+1)}>cnt증가</button>
        </div>
    );
}

export default UseEffectGo;