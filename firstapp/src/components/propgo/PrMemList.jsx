import PrMem from "./PrMem";
import ChinaFood from "./ChinaFood";

function PrMemList(props) {

    let data = [
        "이효리",
        "삼효리",
        "사효리",
        "오효리",
        "육효리"
    ]

    let one = {pname:"차은우", age:25, marriage:true}

    let arr = [
        {pname:"차은우", age:25, marriage:false},
        {pname:"배은우", age:35, marriage:true},
        {pname:"비행기은우", age:15, marriage:false},
        {pname:"자전거은우", age:26, marriage:true},
        {pname:"기차은우", age:55, marriage:true}
    ]

    let menu = {kind:"중식", title:"탕수육",price:25000}

    return (
        <div>
            <h2>PrMemList 입니다</h2>  
            {/* 하위컴포넌트에 props(속성)으로 데이터 대입 
            <PrMem pname="정우성" age={43} marriage={true} />
            <PrMem pname="정좌성" age={23} marriage={false} />
            <PrMem pname="정남성" age={37} marriage={true} />
            <PrMem pname="정중성" age={19} marriage={false} />
            <PrMem pname="북두신성" age={26} marriage={true} />          
            
            {data.map((v, i)=> <PrMem key={i} pname={v} age={26} marriage={true} />  )}
            
            <PrMem pname={one.pname} age={one.age} marriage={one.marriage} />
            */}
            {arr.map((v, i)=> <PrMem key={i} pname={v.pname} age={v.age} marriage={v.marriage} />  )}
            <ChinaFood dd={menu}/>
        </div>
    );
}

/*
5명의 이름,국어,영어,수학,총점,평균,등급 
ExamList.jsx
Exam.jsx


피그마에듀
num   Role   name   firstname   lastname   email
*/
export default PrMemList;