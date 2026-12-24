interface AAA{
    pid:number
    pname:string
}

function AssertGo() {

    let aa = {pid:10, pname:"한가인"}
    console.log(`aa : ${typeof aa} , ${aa as AAA}`)
    let bb:AAA = {pid:20, pname:"두가인"}
    console.log(`bb : ${typeof bb} , ${bb as AAA}`)

    const cc = {pid:30, pname:"세가인"} as const    //as : 변환코드로 강제 형변환
    console.log(`cc : ${cc} ${cc.pid},  ${cc.pname}`)

    const ttt = `{"pid":40, "pname":"네가인"}`
    console.log(`ttt : ${typeof ttt}`)

    let dd = JSON.parse(ttt)
    console.log(`dd : ${typeof dd}`)
    let ee = dd as AAA  //as : dd를 AAA 로 강제 형변환 하겠다
    console.log(`ee : ${typeof ee}, ${ee.pid},  ${ee.pname}`)

    const ttt2 = `{"aid":50, "pname":true}`
    dd = JSON.parse(ttt2)
    console.log(`dd : ${typeof dd} , ${dd.aid},  ${dd.pname}`)
    ee = dd as AAA          //as :  AAA로 보겠다  -- 컴파일속도를 올리기 위해서 사용(개발자가 지정)
    console.log(`ee : ${typeof ee}, ${ee.pid},  ${ee.pname}`)

    let ff = {aid:10, pname:"한가인"}
    let gg = {pid:"아기상어", pname:"한가인"}


    //단독 표현식으로는 사용할 수 없다
    //console.log(aa is AAA)  에러발생


    // 형변환이 가능한지 알려주는 함수
    // is : 함수의 반환타입에서 선언하여 사용
    // vv is AAA : 리턴형으로 is 사용 --> true, false 
    // 함수를 정의하여 사용해야 함 
    // vv가 AAA 형태인지 파악
    function fn(vv:any): vv is AAA{
        if(typeof vv != "object" || vv == null){
            return false
        }
        return typeof vv.pid == 'number' && typeof vv.pname == 'string'
    }

    console.log(`fn(null) : ${fn(null)}`)
    console.log(`fn(100) : ${fn(100)}`)
    console.log(`fn(aa) : ${fn(aa)}`)   // true  : {pid:10, pname:"한가인"}
    console.log(`fn(bb) : ${fn(bb)}`)   // true  : {pid:20, pname:"두가인"}
    console.log(`fn(cc) : ${fn(cc)}`)   // true  : {pid:30, pname:"세가인"}
    console.log(`fn(dd) : ${fn(dd)}`)   // false : {"aid":50, "pname":true}
    console.log(`fn(ff) : ${fn(ff)}`)   // false : {aid:10, pname:"한가인"}
    console.log(`fn(gg) : ${fn(gg)}`)   // false : {pid:"아기상어", pname:"한가인"}
    // as 를 사용하기위해서 is 로 점검후 사용

    //converting VS casting
    // converting : 종류가 다른 것으로 변환하는 것  :: 문자열 <-> 숫자, 문자열 <-> 날짜   :: parsing , formating
    // casting : 종류가 같은 또는 유사한 것을 원하는 형태로 변환하는 것  실수 <-> 정수  :: 강제형변환, 자동형변환

    //interface BBB{answer:boolean, pid:string}

    return (
        <>
            <h2>AssertGo 입니다</h2>
        </>
    );
}

export default AssertGo;