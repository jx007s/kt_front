import React from 'react';

class ClaRec{

    width:number; height:number;
    area:number = 0 // 초기화 필요
    border:number = 0

    constructor(width:number, height:number){
        this.width = width
        this.height = height
        
        this.calc() //생성자에서 초기화 할수 있는 메소드 호출 하여도 직접적인 멤버변수 초기화가 아니면
                    // 초기화로 인지하지 않는다
    }

    calc(){
        this.area = this.width * this.height
        this.border = (this.width + this.height) * 2
    }

    toString(){// 문자열 리턴 : 기본으로 있는 메소드 오버라이딩
        return `<div>${this.width}</div><div>${this.height}</div><div>${this.area}</div><div>${this.border}</div>`
    }


    // DOM 리턴 : 임의로 정의한 메소드
    toHtml(k:number){   // k : key 로 사용하기 위함 매개변수
        return <tr key={k}>
                    <td>{this.width}</td>
                    <td>{this.height}</td>
                    <td>{this.area}</td>
                    <td>{this.border}</td>
                </tr>
    }
}

let rr1 = new ClaRec(5,6)
let rr2 = new ClaRec(10,10)
let rr3 = new ClaRec(8,7)
let rr4 = new ClaRec(15,15)


// ClaRec[] 배열 자료형 - 원소가 ClaRec 인 배열
let arr:ClaRec[] = [
    new ClaRec(5,6),
    new ClaRec(10,10),
    new ClaRec(8,7),
    new ClaRec(15,15)
]
console.log(`rr1 : ${rr1}`)

function Rectangle() {
    return (
        <>
            <h2>Rectangle 입니다</h2>
            {rr1.toString()}
            <table border={1}>
                <tr>
                    <td>가로</td>
                    <td>세로</td>
                    <td>넓이</td>
                    <td>둘레</td>
                </tr>
                {/* 
                {rr1.toHtml()}
                {rr2.toHtml()}
                {rr3.toHtml()}
                {rr4.toHtml()} 
                */}
                {arr.map((vv,i)=>vv.toHtml(i))}
            </table>
        </>
    );
}

export default Rectangle;

/*

OOPExam.tsx

학생 클래스를 정의하고
5명의 학생 정보를 출력하세요
*/