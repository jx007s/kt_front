
/*
클래스 정의
class 클래스명{
    멤버변수 (상태)
    메소드   (동작)
}

*/

class ClaAAA{

    // 멤버변수 : 상태 , 속성
    a = 10          //멤버변수선언
    b = "아기상어"  //멤버변수

    // 동작 
    meth_1(){       //메소드정의
        console.log(`meth_1() 실행`)
    }

    meth_2(){       //메소드정의
        console.log(`meth_2() 실행`)
        return <div>나는무너</div>
    }

    meth_3(){       //메소드정의
        // 멤버변수의 접근 : this.멤버변수
        console.log(`meth_3() 실행 ${this.a} , ${this.b}`)
    }

    meth_4(){       //메소드정의
        // 멤버변수의 접근 : this.멤버변수
        console.log(`meth_4() 실행 ${this.a} , ${this.b}`)
        return <div>{this.a} , {this.b}</div>
    }
}

function OAAA(){

    let a1 //지역변수선언
    
    // new ClaAAA()   - 정의된 클래스로 객체생성
    a1 = new ClaAAA()  //객체생성 및 대입
    let a2 = new ClaAAA()   

    console.log(a1) // ClaAAA {a: 10, b: '아기상어'}
    console.log(a2) // ClaAAA {a: 10, b: '아기상어'}

    a1.a = 20
    a2.b = "엄마상어"
    console.log(a1) // ClaAAA {a: 10, b: '아기상어'}
    console.log(a2) // ClaAAA {a: 10, b: '아기상어'}

    a1.meth_1()
    a1.meth_2()
    a2.meth_1()
    a2.meth_2()
    a1.meth_3()
    a2.meth_3()

    return(<>
        <h1>OAAA 입니다</h1>
        {a1.meth_2()}
        {a2.meth_2()}
        {a1.meth_4()}
        {a2.meth_4()}
    </>)
}

export default OAAA;
