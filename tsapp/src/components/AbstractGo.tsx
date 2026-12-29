import React from 'react';

/*
객체지향프로그래밍의 5대 특징(의의)
1. 상속
2. 다형성 - overriding
3. 추상화 - abstact
4. 정보은닉 - private
5. 캡슐화 - setter, getter(메소드)


*/


class Abs1{
    a:string = "Abs1_a"
    b:number = 10

    meth_1(){
        console.log(`Abs1.meth_1() 실행 : ${this.a}, ${this.b}`)
    }

    meth_2(){}

    toString(){
        return `Abs1 : ${this.a}, ${this.b}`
    }
}

abstract class Abs2{
    a:string = "Abs2_a"
    b:number = 20

    meth_1(){
        console.log(`Abs2.meth_1() 실행 : ${this.a}, ${this.b}`)
    }

    // abstract : 추상화 - 실제 구현 내용이 없고 추상적인 이름만 존재
    // abstract 메소드는 선언만 한다
    // abstract 메소드명(매개변수1, 매개변수2):리턴형; 
    // 클래스 앞에 abstract 지정자 필수
    abstract meth_2():string;

    toString(){
        return `Abs2 : ${this.a}, ${this.b}`
    }
}

// 상속시 에러발생 안함
class AbsChild1 extends Abs1{

}

// 상속시 에러발생 : 반드시 추상메소드를 재정의 하라고 요청
class AbsChild2 extends Abs2{

    //부모에서 추상화되어 있는 메소드 재정의 필수
    meth_2(){
        console.log(`AbsChild2.meth_2() 재정의 실행 : ${this.a}, ${this.b}`)
        return "엄마상어"
    }
}

let aa1 = new Abs1()
let aa2 = new Abs2() //에러 발생 : 추상메소드가 구체화 되어 있지 않기 때문

console.log(`aa1 : ${aa1}`)
aa1.meth_1()
aa1.meth_2()
console.log(`aa2 : ${aa2}`)
aa2.meth_1()
// aa2.meth_2()  정의부가 없어서 에러발생

let cc1 = new AbsChild1()
let cc2 = new AbsChild2()
cc2.meth_1()
cc2.meth_2()
function AbstractGo() {
    return (
        <>
          <h2>AbstractGo 입니다</h2>  
        </>
    );
}

export default AbstractGo;