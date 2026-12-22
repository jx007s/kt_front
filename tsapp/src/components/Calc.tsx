import React from 'react';

// props 사용 불가
//function Calc(props) {



function Calc() {

    let a1 = 10     //자료형을 지정하지 않을 경우 초기화 값으로 변수 타입 지정 (number로 지정)
    let a2: number = 20     //정적자료형 Typescript 방식 변수 선언 (숫자)
    //let a3: number = "아기상어"   문자열대입불가
    a1 = 11
    a2 = 22
    //a1 = "엄마상어";  문자열 대입 불가
    

    return (
        <>
            <h2>Calc 입니다</h2>
            <div>a1 : {a1}</div>
            <div>a2 : {a2}</div>
        </>
    );
}

export default Calc;