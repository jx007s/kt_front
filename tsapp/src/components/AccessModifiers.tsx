import React from 'react';
/*
접근제한자 - 각 스코프(영역)에서 멤버요소에 접근에 제한을 주는 예약어

                클래스내부      하위클래스(extends)     외부,인스턴스,모듈
public(기본값)      O               O                       O

protected           O               O                       X

private             O               X                       X

*/

class AccPar{
    public aa:string = "public.부모aa"
    bb:string = "부모bb"        //기본값 : public

    // const 대신 readonly 사용
    public readonly cc:string = "public.readonly.부모cc"
    protected dd:string = "protected.부모dd"
    private ee:string = "private.부모ee"        //정보은닉

    // 멤버요소로 let, const 사용불가 
    //let vaa = 10
    //const vbb = 20  // const 대신 readonly 사용

    public meth_1(){
        console.log(`public.부모meth_1() ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
    }

    meth_2(){
        console.log(`부모meth_2() ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
    }

    /*
    일반 함수 정의로 readonly 사용불가
    public readonly meth_3(){
        console.log(` public readonly meth_3 ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
    }
    화살표 함수로 readonly 처리    
    */
    public readonly meth_333 = ()=>{
        console.log(`public.readonly.부모meth_333() ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
    }

    protected meth_4(){
        console.log(`protected.부모meth_4() ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
    }

    private meth_5(){
        console.log(`private.부모meth_5() ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
    }

    meth_tt(){
        console.log('부모 meth_tt() 시작 ----------------')
        this.meth_1()
        this.meth_2()
        this.meth_333()
        this.meth_4()
        this.meth_5()
        console.log('부모 meth_tt() 끝 ----------------')
    }
}

class AccChild extends AccPar{

    meth_tt2(){
        //부모 private 접근불가 : ${this.ee}
        //console.log(`자식 meth_tt() 시작 ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd},  ${this.ee}`)
        console.log(`자식 meth_tt() 시작 ${this.aa},  ${this.bb},  ${this.cc},  ${this.dd}`)
        this.meth_1()
        this.meth_2()
        this.meth_333()
        this.meth_4()
        //this.meth_5() 부모 private 접근불가
        console.log('자식 meth_tt() 끝 ----------------')
    }

    //일반 메소드 재정의 가능
    /*
    meth_1(){
        console.log(`자식 일반 재정의 meth_1()`)
    }

    meth_2(){
        console.log(`자식 일반 재정의 meth_2()`)
    }
    public readonly meth_333 = ()=>{
        console.log(`자식 일반 재정의 meth_2()`)
    }

    meth_4(){
        console.log(`자식 일반 재정의 meth_5()`)
    }*/

    // override : 재정의 한다는 것을 명시적으로 알려준다
    override meth_1(){
        console.log(`자식 재정의 meth_1()`)
    }

    override meth_2(){
        console.log(`자식 재정의 meth_2()`)
    }
    public override  readonly meth_333 = ()=>{ // 상수형태이어도 재정의 가능
        console.log(`자식 재정의 meth_2()`)
    }

    override meth_4(){
        console.log(`자식 재정의 meth_5()`)
    }
}

let pp = new AccPar()
//외부 인스턴스 : public 만 접근 가능
//console.log(`pp : ${pp.aa},${pp.bb},${pp.cc},${pp.dd},${pp.ee}`)
console.log(`pp : ${pp.aa},${pp.bb},${pp.cc}`)
pp.meth_1()
pp.meth_2()
pp.meth_333()
//pp.meth_4()
//pp.meth_5()

pp.aa = "부모Naa"
pp.bb = "부모Nbb"
//pp.cc = "부모Ncc"     //readonly - 상수로 사용 const와 비슷
console.log(`pp : ${pp.aa},${pp.bb},${pp.cc}`)

let va = 10
const vb = 20
// readonly - 클래스나 객체 정의부에서 사용
//readonly vc = 30

va = 1111
//vb = 2222

let cc = new AccChild()
cc.meth_tt2()




function AccessModifiers() {
    return (
        <>
            <h2>접근제한자입니다.</h2>
        </>
    );
}

export default AccessModifiers;
