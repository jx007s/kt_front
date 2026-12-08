import React, { useMemo, useState } from 'react';

function UseMemoGo(props) {

    const [arr, setArr] = useState([11,22,33])
    const [no, setNo] = useState('')

    function noChange(e){
        let nn = e.target.value
        console.log(`noChange 실행 ${nn}`)
        setNo(nn)
    }

    function arrAdd(){
        console.log("arrAdd() 실행")
        const newArr = [...arr, parseInt(no)]
        setArr(newArr)
    }

    function calc(){
        console.log("calc() 실행")
        let rr = 0
        for (const i of arr) {
            rr += i
        }
        return rr
    }

    // useMemo :  필요한 시점에서만 실행
    // useMemo(함수, 시점)
    //  useMemo(함수)  : 모든 렌더링
    //  useMemo(함수,[])  : 최초1회 렌더링 시에만 함수실행
    //  useMemo(함수,[변수])  : 변수 변경시에만 함수실행
    let tot = useMemo(()=>calc(),[arr])     //합계 함수 실행후 tot에 대입

    return (
        <div>
            <h1>UseMemoGo 입니다</h1>
            <input type="text" value={no} onChange={noChange} />
            <button onClick={arrAdd}>추가</button>
            <ul>
                {arr.map((vv, i)=><li key={i}>{vv}</li> )}
            </ul>
            <div>합계 : {tot}</div>
        </div>
    );
}

export default UseMemoGo;