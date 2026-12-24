import React from 'react';

class ClaPar{

    aa:String
    bb:number

    constructor(aa:String, bb:number){        
        this.aa = aa
        this.bb = bb
        console.log(`부모 생성자 : ${aa}, ${bb}`)
    }

    method_1(){
        console.log(`ClaPar.method_1() 실행 ${this.aa}, ${this.bb}`)
    }

    method_2(){
        console.log(`ClaPar.method_2() 실행 ${this.aa}, ${this.bb}`)
    }

    toString(){
        return `부모 : ${this.aa}, ${this.bb}`
    }
}
// 자식은 부모를 생성하여 포함 ==> 부모생성자를 실행==> 부모생성자가 사용자정의형태
// 자식 생성시 부모생성자 호출
class ClaChild1 extends ClaPar{

    //bb:String  부모멤버변수와 중첩시 같은 타입사용?
    bb:number
    cc:string
    dd:number

    constructor(aa:string, cc:string, dd:number, bb:number){// 자식 생성시 부모생성자 호출이 필요
        super(aa,100)//부모생성자 호출
        this.cc = cc
        this.dd = dd
        this.bb = bb
        console.log(`자식 생성자 :`)
    }

    method_1(){ //overriding - 부모 메소드 재정의
        console.log(`ClaPar.method_1() 실행(오버라이딩) ${this.aa}, ${this.bb}, ${this.cc}, ${this.dd}`)
    }

    method_3(){
        console.log(`ClaPar.method_3() 실행 ${this.aa}, ${this.bb}, ${this.cc}, ${this.dd}`)
    }

    method_4(){
        console.log(`ClaPar.method_4() 시작 ${this.aa}, ${this.bb}, ${this.cc}, ${this.dd}`)
        this.method_1()
        super.method_1()    //메소드 - super에 의한 부모 메소드 호출
        console.log(`ClaPar.method_4() 끝 -----------------`)
    }

    toString(){

        // this.bb : 자식멤버
        // 멤버변수 - super 에 의한 접근 불가 : super.bb - undefined
        return `자식 : ${this.aa}, ${super.bb}, ${this.bb}, ${this.cc}, ${this.dd}`
    }
}

let pp:ClaPar = new ClaPar("부모1",10)
console.log(`pp : ${pp}`)
pp.method_1()
pp.method_2()
let cc1:ClaChild1 = new ClaChild1("자식1부모생성","자식1cc",300,400)
console.log(`cc1 : ${cc1}`)
cc1.method_1()
cc1.method_2()
cc1.method_3()
cc1.method_4()
console.log(">>>>>>>>>>>>>>>>>>>>>>")
// 실행주체 : 생성된 인스턴스
// 접근주체 : 선언된 변수자료형
let pc:ClaPar =  new ClaChild1("자식2부모생성","자식2cc",3333,4444)
console.log(`pc : ${pc}`)
pc.method_1()
pc.method_2()
pc.method_3()   // 접근이 불가능한 것으로 판단
pc.method_4()
console.log(">>>>>>>>>>>>>>>>>>>>>>")
let cp:ClaChild1 =  new ClaPar("부모2",1111)
console.log(`cp : ${cp}`)
cp.method_1()
cp.method_2()
//cp.method_3() 에러발생
//cp.method_4() 에러발생



function ExtendsGo() {
    return (
        <>
          <h2>ExtendsGo 입니다</h2>  
        </>
    );
}

export default ExtendsGo;