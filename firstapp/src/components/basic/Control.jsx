
function Control(){
    let a = "아기상어"
    if(true){
        a = "엄마상어"
    }
    let b = false
    let c = <h3>치즈케익</h3>   //요소생성

    let d
    if(false){  // if 조건부 렌더링
        d = <h4>떡볶이</h4>
    }else{
        d = <h4>순대</h4>
    }
    /*
    switch 를 이용하여 워크샵장소 출력
    인사부-강, 영업부-산, 두부-콩밭, 부부-안방
    */
   let buseo = "영업부"
   let ws = <div>{buseo} : 회사</div>
    switch (buseo) {
        case "인사부":
            ws = <div>{buseo} : 강</div>
            break;
    
        case "영업부":
            ws = <div>{buseo} : 산</div>
            break;

        case "두부":
            ws = <div>{buseo} : 콩밭</div>
            break;
        case "부부":
            ws = <div>{buseo} : 안방</div>
            break;
    }

    return(
        <>
            <h2>제어문</h2>
            <div>a : {a}</div>

            { 
            /* 
                && and 연산자 - 조건부 렌더링
                true 일때 출력
            */
            }
            {b && <div>자장면</div>}
            {!b && <div>짬뽕</div>}
            {c}
            {d}
            {ws}
        </>
    )
}

export default Control