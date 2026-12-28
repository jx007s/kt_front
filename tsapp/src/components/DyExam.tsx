import React from 'react';

/*
부모 - 학생
      출력
      평가

자식 - 알반,      예체능,           산업체
      국,영,수    국,영,수,예       국,영
평가   평균       5, 10,15 70       평균+5
(재정의)
*/

abstract class DyStud{

    kind:string
    pname:String
    jum:number[]
    tot = 0
    avg = 0

    constructor(kind:string, pname:String,jum:number[]){
        this.kind = kind
        this.pname = pname
        this.jum = jum   
    }
    //calc(){}
    // 리턴형이 없을 경우 void로 지정
    abstract calc():void

    totCalc(){
        this.tot = 0
        for (const j of this.jum) {
            this.tot += j
        }
    }

    blankTD(){

        let ttt = []

        for (let i = this.jum.length; i < 4; i++) {
            ttt.push(<td></td>)
        }

        return <>{ttt}</>
    }

    toHtml(k:number){
        this.totCalc()
        this.calc()

       return <tr key={k}>
            <td>{this.kind}</td>
            <td>{this.pname}</td>
            {this.jum.map((vv, i)=><td key={i}>{vv}</td>)}
            {this.blankTD()}
            <td>{this.tot}</td>
            <td>{this.avg}</td>
       </tr> 
    }
}
class DyGen extends DyStud{
    
    constructor(pname:String,kor:number, eng:number, mat:number){
       super("일반",pname,[kor, eng, mat])  
    }
    calc(){
        this.avg = Math.trunc(this.tot / this.jum.length) 
    }
}

class DyArt extends DyStud{
    
    constructor(pname:String,kor:number, eng:number, mat:number, art:number){
       super("예체능",pname,[kor, eng, mat, art])  
    }
    calc(){
        const rate = [0.05, 0.1, 0.15, 0.7]
        this.avg = 0
        for (let i = 0; i < rate.length; i++) {
            this.avg += this.jum[i] * rate[i]    
        }
        this.avg = Math.trunc(this.avg) 
    }
}

class DyInd extends DyStud{
    
    constructor(pname:String,kor:number, eng:number){
       super("산업체",pname,[kor, eng])  
    }
    calc(){
        this.avg = Math.trunc(this.tot / this.jum.length + 5) 
    }
}

let sts:DyStud[] = [
    new DyInd("장동건",67,68),
    new DyGen("장서건",67,68,63),
    new DyArt("장남건",37,58,73,94),
    new DyArt("장중건",97,78,53,34),
    new DyInd("북두신건",77,78)
]



function DyExam() {
    return (
        <>
            <h2>DyExam 입니다</h2>
            <table border={1}>
                <tr key="aa">
                    {"종류,이름,국어,영어,수학,예체능,총점,평가".split(",").map((vv,i)=><td key={i}>{vv}</td>)}    
                </tr>
                {sts.map((vv,i)=>vv.toHtml(i))}
            </table>
            
        </>
    );
}

export default DyExam;
/*
DyShapeGo.tsx
도형의 종류, 둘레, 넓이를 출력하세요
부모: 도형

자식 :          둘레                넓이
원              반지름*2*원주율     반지름*반지름*원주율
직사각형        (가로+세로) * 2     가로*세로
작각삼각형      가로+세로+빗면      가로*세로 / 2



*/