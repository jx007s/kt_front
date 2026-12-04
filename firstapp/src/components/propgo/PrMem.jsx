// 함수매개변수 - 속성을 묶어놓은 키배열
function PrMem(ppp){

    //console.log(ppp)
    return (
        <>
            <div>
                PrMem 이지롱
                <br/>
                이름:{ppp.pname}, 나이:{ppp.age}, 결혼:{ppp.marriage?"기혼":"미혼"}
            </div>
        </>
    )
}

export default PrMem