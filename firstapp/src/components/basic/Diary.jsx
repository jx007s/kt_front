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
    /*
    arr2.forEach((t,i)=>{// t:원소 , i : index
        days.push(<div key={i}>{t}</div>)
    })*/

    //방법3
    /*
    배열.map() 함수
    매개변수 : 반복으로 실행될 함수(고차함수)
    고차함수에서 리턴값으로 배열을 새로 생성
    
    let arr3 = arr2.map((t,i)=>{// t:원소 , i : index
        return <div key={i}>{t}</div>
    })
    console.log(arr3)
    */

    let arr4 = [5,2,7,9,3]

    // v를 받아 10을 곱해서 리턴
    function ten(v, k){
        let res = v*10
        console.log(v, res, k)
        return res
    }
    //let rr = ten(3,1)
    //console.log("rr",rr)
    let arr5 = arr4.map(ten)
    console.log(arr5)  //  [50, 20, 70, 90, 30]

    let arr6 = arr4.map((v, k)=>{
        let res = v*100
        console.log(v, res, k)
        return res
    })
     console.log(arr6)  

    let dates = []
    for (let i = 0; i < firstDay; i++) {
        dates.push(<div  key={"bb"+i}></div>)  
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
        dates.push(<div  key={"dd"+i} className={nowCC}>{i}</div>)  
    }

    return(
        <>
            <h1>달력</h1>
            <main>
                <h2>{toTitle}</h2>
                {/* <div>{days}</div> */}
                {/* <div>{arr3}</div> */}
                <div>
                    {/* {arr2.map((t,i)=>{// t:원소 , i : index
                        return <div key={i}>{t}</div>
                    })} */}
                    {arr2.map( (t,i)=> <div key={i}>{t}</div> )}
                </div>
                <article>{dates}</article>
            </main>
        </>
    )
}

export default Diary