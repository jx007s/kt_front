import React from 'react';

class DragChild{
    pname:string
    myMoney = 0
    static mom = 100

    constructor(pname:string){
        this.pname = pname
    }
    
    showMeTheMoney(money:number){

        this.myMoney += money
        DragChild.mom -= money
        console.log(`${this.pname} : ${money}(${this.myMoney})`)
        console.log(`\t잔액:${DragChild.mom}`)

    }

    missionComplete(money:number){

        this.myMoney += money
        DragChild.mom += money
        console.log(`${this.pname} : ${money}(${this.myMoney})`)
        console.log(`\t잔액:${DragChild.mom}`)

    }
    
}

let son = new DragChild("아들")
let daughter = new DragChild("딸")
let atm = new DragChild("아빠")
son.showMeTheMoney(10)
daughter.showMeTheMoney(8)
atm.missionComplete(50)
daughter.showMeTheMoney(11)
son.showMeTheMoney(7)
atm.showMeTheMoney(15)  // 이 사람이!!!
son.missionComplete(30) //  건강하게만 자라다오


function DragonMoney() {
    return (
        <>
            <h2>용돈 입니다</h2>
        </>
    );
}

export default DragonMoney;