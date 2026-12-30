import React from 'react';


class ClaSt{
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

    constructor(){
        console.log(`생성자 실행`)
    }
    toString(){
        return `${this.aa},${this.bb},${this.cc},${this.dd}`
    }
}

let cc1 = new ClaSt()
console.log(`-------------------`)
let cc2 = new ClaSt()
console.log(`-------------------`)
console.log(`cc1 : ${cc1}`)
console.log(`cc2 : ${cc2}`)

function StaticGo() {
    return (
        <>
            <h1>StaticGo 입니다</h1>
        </>
    );
}

export default StaticGo;