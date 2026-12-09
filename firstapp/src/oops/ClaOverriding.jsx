import React from 'react';

class ClaGrand{

    meth_g1(){
        console.log(`할아버지 meth_g1() 실행`)
    }
    meth_g2(){
        console.log(`할아버지 meth_g2() 실행`)
    }
}

class ClaPar extends ClaGrand{

    a = "부모a"
    b = "부모b"

    meth_1(){
        console.log(`부모 meth_1() 실행 ${this.a}, ${this.b}`)
    }
    meth_2(){
        console.log(`부모 meth_2() 실행 ${this.a}, ${this.b}`)
    }
    meth_g2(){  // 할아버지 overriding - 이하 상속 받는 클래스는 오버라이딩 된 메소드로만 처리해라
        console.log(`부모 meth_g2() 실행`)
    }
}

class ClaChild extends ClaPar{
    c = "자식c"
    b = "자식b" //부모와 이름이 겹침 : 자식에서 선언한 멤버사용 (hiding)

    meth_3(){
        console.log(`자식 meth_3() 실행 ${this.a}, ${this.b}, ${this.c}`)
    }
    meth_2(){ //부모와 이름이 겹침 : 자식에서 선언한 멤버사용 (overriding(재정의))
              // ClaPar 을 접근하여 사용할 경우 자식에서 재정의한 메소드가 실행된다.
        console.log(`자식 meth_2() 실행 ${this.a}, ${this.b}, ${this.c}`)
    }
    meth_4(){
        //super.b : 부모 멤버변수 부모접근자로 호출 불가
        console.log(` b:  ${this.b} , ${super.b} -----------`)
        this.meth_2()
        super.meth_2()  // super 부모접근자 - 부모 메소드를 접근한다(오버라이딩시 부모메소드호출시사용)
        //super.super.meth_g2()
        console.log(` meth 4 끝 -----------`)
    }
}

function ClaOverriding(props) {
    let cc = new ClaChild()
    console.log(`부모 : ${cc.a}, ${cc.b}`)
    cc.meth_1()
    cc.meth_2()
    console.log(`자식 : ${cc.c}`)
    cc.meth_3()
    cc.meth_4()
    //cc.super.meth_2()  super : 부모접근자 - 클래스 정의부에서 사용
    cc.meth_g1()
    cc.meth_g2()
    return (
        <>
           <h1>ClaOverriding</h1> 
        </>
    );
}

export default ClaOverriding;