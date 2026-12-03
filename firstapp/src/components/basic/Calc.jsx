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
    let pname = "장동건"
    let kor = 88, eng = 97, mat = 92
    let tot = kor + eng + mat
    let avg = tot / 3
    let grade = avg >= 90 ? "수" :
                avg >= 80 ? "우" :
                avg >= 70 ? "미" :
                avg >= 60 ? "양" :
                            "가"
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
            <div>이름  : {pname}</div>
            <div>국어  : {kor}</div>
            <div>영어  : {eng}</div>
            <div>수학  : {mat}</div>
            <div>총점  : {tot}</div>
            <div>평균  : {avg}</div>
            <div>등급  : {grade}</div>
        </>
    )
}

export default Calc