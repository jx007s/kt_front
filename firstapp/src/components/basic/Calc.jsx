function Calc(){

    let a = 10 , b = 7
    let ttt = `${a} + ${b} : ${a+b}`
    /* exam 을 구현하자
        이름
        국어
        영어
        수학
        총점
        평균
        등급
    */
    return(
        <>
            <h2>Calc 입니다</h2>
            {   
                //주석처리   
            }
            <div> a : {a}</div>
            <div> {a} + {b} : {a+b} </div>
            <div> {ttt} </div>
            { // 표현식 : 출력용으로 {} 를 사용
                // 과도한 연산작업은 불가
             // let c = 20  
            }
            
        </>
    )
}

export default Calc