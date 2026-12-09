import React from 'react';

class ClaConst{
    a = 10
    b = 20

    print(){
        console.log(`ClaConst ${this.a} , ${this.b}`)
    }

    constructor(aa,b){// 생성시 자동호출 , 매개변수를 생성시 받아옴
                        // 멤버변수 초기화 할때 주로 사용
        this.a = aa     // 멤버변수 = 매개변수
        this.b = b
        console.log(`ClaConst 생성자 ${aa}, ${b},  ${this.a}, ${this.b}`)
    }
}

class Stud{
    constructor(pname, kor, eng,mat){
        this.pname = pname
        this.jum = [kor, eng,mat]
        this.calc() //생성시 계산
    }

    calc(){
        this.tot = 0
        for (const i of this.jum) {
            this.tot += i
        }
        this.avg = this.tot / this.jum.length
    }

    ppp(idx){
       // console.log("ppp실행")
        return  <div key={idx}>{this.pname} {this.jum} {this.tot} {this.avg}</div>
        
    }
}


function ClaOver(props) {

    let ccc = new ClaConst(100,200)  // aa = 100, b = 200
    let ccc2 = new ClaConst(300,400)
    new ClaConst(500,600)

    ccc.a = 111 //멤버변수를 생성자로 초기화 후 대입
    ccc.b = 222
    ccc.print()
    ccc2.print()

    let studs = [
        new Stud("정우성",77,78,71),
        new Stud("정좌성",67,68,61),
        new Stud("정중성",97,98,91),
        new Stud("정남성",57,58,51),
        new Stud("정북성",87,88,81)
    ]
    return (
        <>
            <h1>ClaOver</h1>
            {studs.map((vv , i)=>vv.ppp(i))}
        </>
    );
}

export default ClaOver;