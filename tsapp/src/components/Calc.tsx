import React from 'react';

// props 사용 불가
//function Calc(props) {



function Calc() {

    let a1 = 10     //타입추론 : 자료형을 지정하지 않을 경우 초기화 값으로 변수 타입 지정 (number로 지정)
    let a2: number = 20     //정적자료형 Typescript 방식 변수 선언 (숫자)
                            // 변수명 : 변수타입
    //let a3: number = "아기상어"   문자열대입불가
    a1 = 11
    a2 = 22
    //a1 = "엄마상어";  문자열 대입 불가
    let a3:boolean = true           // true, false
    let a4:string = "아빠상어"       //문자열
    let a5:any = 123                //모든자료형 - 권장하지 않음
    let a6:undefined = undefined    //undefined 자료형 이면서 값
    
    a5 = false
    a5 = "할머니상어"
    //a6 = 123
    //a6 = false

    let oo1 = {pname:'장동건', age:37, marriage:true}   //object(묶음형태 : 객체)
    //        {pname:string, age:number, marriage:boolean} 타입추론
    oo1.pname = "장서건"
    //oo1.pname = 1234

    //interface 정의 - 객체(object)의 속성 타입을 가지게 됨
    /*
    interface 인터페이스명{ 인터페이스명은 대문자로 시작하는 것을 관례로 한다
        속성명1:속성타입1,
        속성명2:속성타입2
        ...
    }
    인터페이스 변수 선언
    변수명:인터페이스명 = {속성1:값1, 속성2:값2 ,...}
    */
   interface Mem{   
        pname:string
        age:number
        marriage:boolean
        mil?:string     //optional : 존재 선택적 속성
   }

                    // 인터페이스 정의한 속성 갯수, 타입 모두 일치해야 한다
   let mm1 :Mem = { marriage:false, pname:"정우성", age:54}
   // 정의하지 않은 속성 부여 불가
   //let mm2 :Mem = { marriage:false, pname:"정우성", age:54, kor:82}
   let mm3 :Mem = { marriage:false, pname:"정남성", age:34, mil:"해병대"}

    return (
        <>
            <h2>Calc 입니다</h2>
            <div>a1 : {a1}</div>
            <div>a2 : {a2}</div>
            <div>a3 : {a3}</div>
            <div>a4 : {a4}</div>
            <div>a5 : {a5}</div>
            <div>a6 : {a6}</div>
            <div>mm1 : {mm1["pname"]}, {mm1.age}, {mm1.marriage}, {mm1.mil}</div>
            <div>mm3 : {mm3["pname"]}, {mm3.age}, {mm3.marriage}, {mm3.mil}</div>
        </>
    );
}

export default Calc;
