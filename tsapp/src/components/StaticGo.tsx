import React from 'react';

/*
클래스,객체 라이프 사이클

--------------------------   클래스 호출  : Math.round()
1. 스태틱변수 공간확보
2. 스태틱 메소드설정
3. 스태틱변수대입(스태틱 메소드 호출)
---------------------------   인스턴스 생성  : new Date()
4. 멤버변수 공간확보
5. 메소드 설정
6. 멤버변수 대입(메소드 호출)
---------------------------
7. 생성자



        static(클래스영역)          instance(힙)
메모리      클래스                    힙
동작        직접호출                  힙에 공간할당 후 접근
            ClaSt                   cc1 = new ClaSt()
접근        클래스로 어디서는가능      접근자에 의해 가능
            ClaSt.sa                    cc1.aa
호출        static->static          instance->instance,static
            static->instance 불가
사용         공용                       권한 및 보호
*/


class ClaSt{

                                // 변수명이 같아도 정상실행
    cnt:number                  // this.cnt  
    static cnt:number = 0       // ClaSt.cnt
    pname:string
    constructor(pname:string, cnt:number){
        this.cnt = cnt
        this.pname = pname
        console.log(`${this.pname} 생성자 실행 : ${cnt}`)
    }

    add(){
        this.cnt++      // 자신의 멤버를 증가
        ClaSt.cnt++     // static이므로 인스턴스에서 증가하여도 공용으로 증가
        console.log(`${this.pname} add() : ${this.cnt}, ${ClaSt.cnt}`)
    }

    aa:string = this.initAA()
    bb:string = this.initBB()
    cc:string = this.initCC()
    dd:string = this.initDD()


    initAA(){
        console.log(`initAA() 실행`)
        return "in_a"
    }

    initBB(){
        console.log(`initBB() 실행`)
        return this.cc
    }
    initCC(){
        console.log(`initCC() 실행`)
        return "in_c"
    }
    initDD(){
        console.log(`initDD() 실행`)
        return this.cc
    }

    // static 변수 초기화로 인스턴스메소드 호출 불가
    //static sa:string  = this.initAA()//static 변수
    
    
    // static 접근 우선순위가 가장 높다
    // class 호출, 접근시 1개의 변수 형태만 허용한다(공용)
    // 클래스명으로 호출 가능
    static sa:string = ClaSt.me_sa()

    // static : 정적처리 
    static me_sa(){
        console.log(`me_sa() 실행`)
        return "st_sa"
    }

    static me_sb(){
        console.log(`me_sb() 실행`)
    }


    ins_1(){
        console.log(`ins_1() 실행`)
    }
    ins_tot(){
        //instance->instance,static 접근가능
        console.log(`ins_tot() 시작 ${this.aa}, ${ClaSt.sa}-----`)
        this.ins_1()
        ClaSt.sta_1()
        console.log(`ins_tot() 끝-----`)
    }

    static sta_1(){
        console.log(`static sta_1() 실행`)
    }
    static sta_tot(){
        //static->static
        //static->instance 불가 ${this.aa}, this.ins_1()
        //console.log(`static sta_tot() 시작 ${this.aa}, ${ClaSt.sa}-----`)
        console.log(`static sta_tot() 시작 ${ClaSt.sa}-----`)
        //this.ins_1()
        ClaSt.sta_1()
        console.log(`static sta_tot() 끝-----`)
    }

    
    toString(){
        return `${this.aa},${this.bb},${this.cc},${this.dd}`
    }
}
//ClaSt.me_sb() 호출시
//ClaSt 이 먼저호출 ::> 스태틱변수 sa 초기화 실행 --> me_sa() 실행
//이후 .me_sb() 실행

ClaSt.me_sb()
console.log(`ClaSt.sa : ${ClaSt.sa}`)
//console.log(`ClaSt.aa : ${ClaSt.aa}`)
console.log(`-------------------`)
let cc1 = new ClaSt("cc1",10)
console.log(`-------------------`)
let cc2 = new ClaSt("cc2",1000)
console.log(`-------------------`)
console.log(`cc1 : ${cc1}`)
console.log(`cc2 : ${cc2}`)
cc1.ins_tot()
cc2.ins_tot()
ClaSt.sta_tot()
cc1.add()
cc2.add()
cc1.add()
cc2.add()
cc1.add()
cc2.add()

function StaticGo() {
    return (
        <>
            <h1>StaticGo 입니다</h1>
        </>
    );
}

export default StaticGo;