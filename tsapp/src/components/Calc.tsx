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

   //익명 인터페이스 정의 및 초기화
   let mm4 : {   
        pname:string
        age:number
        marriage:boolean
   } = { marriage:false, pname:"정중성", age:27}


   // 매개변수도 타입 지정
   // cc:{pname:string, age:number, marriage:boolean} 매개변수 타입을 익명인터페이스로 선언
   function fn_1(aa:number, bb:string, cc:{pname:string, age:number, marriage:boolean}){

        console.log(`fn_1 실행 : ${aa}, ${bb}, ${cc.pname}, ${cc.age}, ${cc.marriage}`)
   }

   fn_1(10,"아기상어",{pname:"이효리",age:23,marriage:false})
   //fn_1(aa:20, bb:"엄마상어",{pname:"삼효리",age:33,marriage:false})  매개변수는 interface 가 아님

   // 클래스 정의
   class ClaAAA{
        pname:string = "기본이름"   //멤벼변수 초기값 필수
        age:number = 27
        marriage:boolean = false

        // 메소드 정의 - 인터페이스와 다른점
        meth_1(aa:number, bb:number){

            console.log(`ClaAAA.meth_1() 실행 ${aa}, ${bb}, ${this.pname}, ${this.age}, ${this.marriage}`)
        }

         meth_2(pname:string, age:number, marriage:boolean){
            this.pname = pname
            this.age = age
            this.marriage = marriage

            console.log(`ClaAAA.meth_2() 실행 ${this.pname}, ${this.age}, ${this.marriage}`)
        }
   }

   class ClaBBB{

        // 생성자로 초기화 할 경우 멤버변수 선언시 초기화 하지 않아도 된다
        pname:string
        age:number
        marriage:boolean

        constructor(pname:string, marriage:boolean){//생성자
            console.log(`ClaBBB  생성자 ${pname}, ${marriage}`)
            //  멤버 초기화 가능
            this.pname = pname
            this.age = 25
            this.marriage = marriage

        }


        // toString() 문자열로 인스턴스 호출시 실행
        toString(){

            return `ClaBBB.toString() 실행  ${this.pname}, ${this.age}, ${this.marriage}`
        }

   }

   let aa1 = new ClaAAA()
   aa1.pname = "약속해줘"
   console.log(`aa1 : ${aa1.pname} , ${aa1.age} , ${aa1.marriage}`)
   aa1.meth_1(11,22)
   aa1.meth_2("소원을말해봐",32,true)
   console.log(`aa1 : ${aa1.pname} , ${aa1.age} , ${aa1.marriage}`)

   let bb1 = new ClaBBB("붉은노을",true)
   console.log(`aa1 : ${aa1}`) // ClaAAA.toString() 호출  : [object Object] toString() 을 선언하지 않은 기본형태
   console.log(`bb1 : ${bb1}`) // ClaBBB.toString() 호출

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
            <div>mm4 : {mm4["pname"]}, {mm4.age}, {mm4.marriage}</div>
            {/* 
            에러발생 문자열 호출이 아니므로 toString() 을 자동으로 호출 하지 않음
            <div>aa1 : {aa1}</div>
            <div>bb1 : {bb1}</div> */}
            <div>aa1 : {aa1.toString()}</div>
            <div>bb1 : {bb1.toString()}</div>
        </>
    );
}

export default Calc;
