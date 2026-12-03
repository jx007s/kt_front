function Repp(){

    // <div> 가 5개 있는 배열
    let arr1 = [
        <div>박스1</div>,
        <div>박스2</div>,
        <div>박스3</div>,
        <div>박스4</div>,
        <div>박스5</div>
    ]

    let dd = [] //배열생성
    for (let i = 0; i < 5; i++) {
        //dd.push(i)
        dd.push(<div>상자{i}</div>) // div를 생성하여 추가
    }
    console.log(dd)

    let animal = ["호랑이","거북이","두루미","병아리","상어"]

    let aniDiv = []
    for (const k in animal) {
        let aa = animal[k]
        aniDiv.push(<div>{aa}</div>)
    }
    return(
        <>
        <h2>반복문</h2>
        {
        /*직접 for문이나 if 작성불가
        for (let i = 0; i < array.length; i++) {
            
            
        }
        */
        }
        {arr1}{/* 요소로 구성된 배열 렌더링가능 */}
        {dd}
        {aniDiv}
        </>
    )
}

export default Repp