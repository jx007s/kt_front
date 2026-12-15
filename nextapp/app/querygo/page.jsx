import { Suspense } from "react"


async function Asxzd({searchParams}){

    console.log("querygo 진입2")

                        //props.searchParams
    const ppArr = await searchParams        // query 를 받아오는 객체
    // ppArr.쿼리이름 : 쿼리가져오기(문자열형태로 가져옴)
    // ppArr["쿼리이름"] : 쿼리가져오기(문자열형태로 가져옴)
    const titleArr = ["aid","age","marriage"]
    //console.log(ppArr)

    // return <>
    //     <h2>querygo 입니다.</h2>
    //     <div>aid:{ppArr["aid"]}</div>
    //     <div>age:{ppArr.age}</div>
    //     <div>marriage:{ppArr.marriage}</div>
    // </>
    return <>
        <h2>querygo 입니다.</h2>
        {titleArr.map((vv,i)=><div key={i}>{vv} : {ppArr[vv]}</div>)}
    </>
}


export default function qwer({searchParams}){
    
    

    return <Suspense fallback={<div>대기중</div>}>
                 <Asxzd searchParams={searchParams}/>
            </Suspense>
}