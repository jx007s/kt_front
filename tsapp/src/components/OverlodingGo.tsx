import React from 'react';

function fn(aa:number, bb:string){

    console.log(`fn 실행 ${aa}, ${bb}`)
}
/*
function fn(aa:number, bb:string, cc:number){

    console.log(`fn 실행 ${aa}, ${bb}, ${cc}`)
}*/

// 함수 선언 - 함수의 존재여부 : 실제 함수정의가 있어야 한다
//function 함수명(매개변수1, 매개변수2...): 리턴형;

// overloading : 같은이름으로 함수를 여러개 선언 - 매개변수가 다르다
function ffnn(aa:number, bb:string): string;
function ffnn(aa:number, bb:string, cc:number): string;     //  갯수다름
function ffnn(aa:number, bb:number): string;                //타입다름



// 함수 정의 - 함수의 실제 내용(overloading 이 되어 있어도 실제 실행하는 것은 1개의 함수에서 실행)
// 갯수다름 - optional로 처리 => cc?:number
// 타입 다름 - 다중자료형 지정으로 처리  bb:string | number
function ffnn(aa:number, bb:string | number , cc?:number){
    console.log(`ffnn 실행 ${aa}, ${bb}, ${cc}`)
    console.log(`typeof bb : ${typeof bb}`)  //자료형을 문자열로 출력
    if(typeof bb == 'number'){
        console.log(`bb를 숫자로 계산`)
    }else if(typeof bb == 'string'){
        console.log(`bb를 문자열로 계산`)
    }
    return "나는무너"
}
/* 두개의 같은 함수를 정의 불가
function ffnn(aa:number, bb:string, cc:number){
    return "나는상어"
}*/

fn(10,"아기상어")
console.log('------------------')
ffnn(20,"엄마상어")
console.log('------------------')
ffnn(30,"아빠상어",1111)
console.log('------------------')
ffnn(40,1357)


function OverlodingGo() {
    return (
        <>
          <h2>OverloadingGo 입니다</h2>  
        </>
    );
}

export default OverlodingGo;