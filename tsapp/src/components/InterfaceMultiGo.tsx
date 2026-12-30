import React from 'react';

interface Casher{
    cash:(money:number)=>void
    hello:()=>void
}
interface Hall{
    serving:(no:number)=>string
    hello:()=>void
}
interface Kitchen{
    wash:()=>number
}

// 인터페이스 다중 상속 가능
interface Restaurant extends Casher, Hall, Kitchen{}

class AlbaRest implements Restaurant{

    private pname:string
    constructor(pname:string){
        this.pname = pname
    }
    cash(money: number){
        console.log(`${this.pname} ${money} 계산해요`)
    }
    hello(){
        console.log(`${this.pname} 인사해요`)
    }
    serving(no: number){
        console.log(`${this.pname} ${no}테이블에 서빙해요`)
        return '김치찌개'
    }
    wash(){
        console.log(`${this.pname} 설겆이해요`)
        return 5
    }
}

let alba:AlbaRest[] = [
    new AlbaRest('전지현'),
    new AlbaRest('송혜교')
]
let cc:Casher
let hh:Hall
let kk:Kitchen

cc = alba[0]    //계산대에 알바0호 배치
hh = alba[1]    //홀에 알바1호 배치

cc.hello()
hh.hello()
let rr = hh.serving(3)
console.log(`rr: ${rr}`)
cc.cash(7500)
kk = alba[1]    //주방에 알바1호 배치
kk.wash()


function InterfaceMultiGo() {
    return (
        <>
            <h2>InterfaceMultiGo 입니다</h2>
        </>
    );
}

export default InterfaceMultiGo;