import React from 'react';

/*
클래스의 상속관계정의

자식클래스 => 부모클래스의 멤버요소를 포함하고 있다
class 부모클래스명{

}

class 자식클래스명 extends 부모클래스명{

}

*/

class ClaPar{

    a = "부모a"
    b = 10

    meth_1(){
        console.log(`부모 meth_1() 실행 ${this.a}, ${this.b}`)
    }
    meth_2(){
        console.log(`부모 meth_2() 실행 ${this.a}, ${this.b}`)
    }
}

class Uncle{

}

// 단일 상속만 가능 , 다중상속 불가
class ClaChild1 extends ClaPar{ // , Uncle{
    c = "자식1.c"

    meth_3(){
        console.log(`자식1 meth_3() 실행 ${this.a}, ${this.b}, ${this.c}`)
    }
}

class ClaChild2 extends ClaPar{
    d = "자식2.d"

    meth_4(){
        console.log(`자식2 meth_4() 실행 ${this.a}, ${this.b}, ${this.d}`)
    }
}


function ClaExtends(props) {

    let pp = new ClaPar()
    let cc1 = new ClaChild1()
    let cc2 = new ClaChild2()

    console.log(`pp : ${pp.a} , ${pp.b}`)

    //부모인스턴스 : 자식멤버요소 접근불가
    //console.log(`pp : ${pp.a} , ${pp.b}, ${pp.c}`)
    pp.meth_1()
    pp.meth_2()
    //pp.meth_3()
    console.log(`cc1 : ${cc1.a} , ${cc1.b}, ${cc1.c}`)
    //console.log(`cc1 : ${cc1.d}`)
    cc1.meth_1()
    cc1.meth_2()
    cc1.meth_3()
    //cc1.meth_4()  형제 클래스의 멤버요소 접근 불가

    console.log(`cc2 : ${cc2.a} , ${cc2.b}, ${cc2.d}`)
    //console.log(`cc2 : ${cc2.c}`)
    cc2.meth_1()
    cc2.meth_2()
    //cc2.meth_3()
    cc2.meth_4()

    return (
        <>
            <h1>상속</h1>
        </>
    );
}

export default ClaExtends;