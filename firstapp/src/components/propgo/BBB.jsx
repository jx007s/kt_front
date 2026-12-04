import React, { useState } from 'react';


var cnt2 = 0

function StComp(props){

    let {age} = props

    const [no, chNo] = useState(10)
    const [age3, setAge3] = useState(age)
    /*
    const [변수명, 함수명] = useState(초기값)
    var 변수명 = 초기값
    var no = 10
    함수명 : 변수에 매개변수 대입, 렌더링 다시실행 : 컴포넌트 함수다시실행
    function chNo(a){
        no = a
        StComp() 다시 렌더링
    }

    */



    //props.pname = "차금우"  props 변경불가
    //props.age++
    let pname2 = props.pname
    let age2 = props.age

    let cnt = 0  // 리렌더링시 다시 초기화

    function fn_1(){
        console.log(`fn_1 실행 ${++cnt} , ${++cnt2}`)  // 변수의 값 변경
                            // 화면갱신(렌더링) 을 하지 않음
    }

    //fn_1()
    
    function fn_2(){
        chNo(no+1)   // state 변수값 변경 및 리렌더링
        console.log(`fn_2 실행 ${no}`)
                            
    }

    function fn_3(){
        setAge3(age3+1)
        console.log(`fn_3 실행`)
                            
    }

    return (
        <div>
            <h2>StComp 입니다.</h2>
            <div>props.pname : {props.pname}</div>
            <div>props.age : {props.age}</div>
            <div>pname2 : {pname2}</div>
            <div>age2 : {age2}</div>
            <div>age3 : {age3}</div>
            <div>cnt : {cnt} , {cnt2}</div>
            <button onClick={fn_1}>눌러바1</button>
            <div>no : {no}</div>
            <button onClick={fn_2}>눌러바2</button>
            <button onClick={fn_3}>눌러바3</button>
        </div>
    )
}

function BBB(props) {
    return (
        <div>
            BBB입니다
            <StComp pname="차은우" age={34} />
        </div>
    );
}

export default BBB;