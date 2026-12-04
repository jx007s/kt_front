import './Diary.css'

function Diary(){

    let today = new Date()
    let now = today.getDate()
    console.log(now)
    let toTitle = `${today.getFullYear()}년 ${today.getMonth()+1}월`

    // 12/1 의 요일번호  일:0-> 토:6
    let firstDay = new Date(today.getFullYear(),today.getMonth(),1).getDay()

    //이번달의 마지막날
    let lastDate = new Date(today.getFullYear(),today.getMonth()+1,0).getDate()

    console.log(lastDate)

    
    let days = []

    //방법1
    /*for(let t of "일월화수목금토"){//문자열은 배열 ["일","월","화","수","목","금","토"]
        //console.log(t)
        days.push(<div>{t}</div>)
    }*/

    //방법2
    let arr2 = ["일","월","화","수","목","금","토"]
    arr2.forEach((t,i)=>{// t:원소 , i : index
        days.push(<div key={i}>{t}</div>)
    })



    let dates = []
    for (let i = 0; i < firstDay; i++) {
        dates.push(<div></div>)  
    }
    for (let i = 1; i <=lastDate; i++) {
        let cc = '#fff'
        let nowCC = ''
        if(now==i){
            cc="#ff0"
            nowCC = "now"
        }
        //dates.push(<div style={{backgroundColor:cc}}>{i}</div>)  
        // class 지정시 속성을 class 가 아닌 className 으로 지정
        dates.push(<div className={nowCC}>{i}</div>)  
    }

    return(
        <>
            <h1>달력</h1>
            <main>
                <h2>{toTitle}</h2>
                <div>{days}</div>
                <article>{dates}</article>
            </main>
        </>
    )
}

export default Diary