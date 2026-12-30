import React from 'react';

// 인터페이스의 정의 : 방향제시, 작업지시서
// 실제 값이 없음
interface In_1{
    aa:string   // 변수선언만 함 , 초기화 없음
    bb:number
    //dd:string     같은 이름의 다른 타입의 변수 선언 에러

    // 메소드 선언부만 존재함, 정의부 없음
    // 추상메소드만 존재
    meth_1:()=>void
    meth_2:(a:number)=>string
    //meth_4:()=>void   같은 이름의 다른 매개변수,리턴 메소드 선언 금지
}

interface In_2{
    aa:string
    cc:boolean
    //dd:number      같은 이름의 다른 타입의 변수 선언 에러

    meth_1:()=>void
    meth_3:(a:number, b:number)=>void
    //meth_4:(c:number)=>void    같은 이름의 다른 매개변수,리턴 메소드 선언 금지
}

// 클래스는 인터페이스를 상속하지 않는다, 구현한다
//class ClaImpl extends In_1{}
// 인터페이스에서 선언한 모든 메소드(추상메소드) 를 정의해야 한다(구현해야한다)
// 인터페이스에서 선언한 멤버변수도 선언 및 초기화 한다

// 다중구현가능
class ClaImpl implements In_1, In_2{

    aa:string = "나는무너" 
    bb:number = 10
    cc = true
    //dd:number = 20         2개의 인터페이스를 구현시 같은이름의 다른 타입 변수에러발생
    //dd:string = "나는고래"

    meth_1(){
        console.log(`ClaImpl.meth_1() 실행`)
    }

    meth_2(a:number){
        console.log(`ClaImpl.meth_2() 실행 : ${a}`)
        return "아기상어"
    }
    meth_3(a:number, b:number){
        console.log(`ClaImpl.meth_3() 실행 : ${a}, ${b}`)
    }
    /*
    meth_4(){   매개변수 유무에 따라 에러 발생 가능 - 권장하지 않음
        console.log(`ClaImpl.meth_4() 실행`)
    }*/
}
let impl:ClaImpl =  new ClaImpl()
console.log(`impl:${impl.aa}, ${impl.bb}, ${impl.cc}`)
impl.meth_1()
let rr = impl.meth_2(11)
console.log(`rr : ${rr}`)
impl.meth_3(22,33)
//impl.meth_4()

let cc1:In_1 = impl
console.log(`cc1:${cc1.aa}, ${cc1.bb}`)
//console.log(`cc1:${cc1.aa}, ${cc1.cc}`)
cc1.meth_1()
rr = cc1.meth_2(11)
console.log(`rr : ${rr}`)
//cc1.meth_3(33,44)
//cc1.meth_4()

let cc2:In_2 = impl
//console.log(`cc2:${cc2.aa}, ${cc2.bb}`)
console.log(`cc2:${cc2.aa}, ${cc2.cc}`)
cc2.meth_1()
//rr = cc2.meth_2(11)
cc2.meth_3(33,44)
//cc2.meth_4(44)

function InterfaceGo() {
    return (
        <>
          <h2>InterfaceGo 입니다</h2>  
        </>
    );
}

export default InterfaceGo;