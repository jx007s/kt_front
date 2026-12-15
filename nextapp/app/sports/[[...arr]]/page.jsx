/*
    [[...arr]] : Optional-Catch-all 세그먼트

    
    현재 위치 : app/sports/[...arr]/page.jsx

    [[...arr]] : Catch-all 세그먼트 에 진입하는 Link

    <Link href={`/sports`}>/sports</Link>                            ==> arr =  undefined
    <Link href={`/sports/aaa`}>/sports/aaa</Link>                    ==> arr =  ['aaa']
    <Link href={`/sports/bbb/123`}>/sports/bbb/123</Link>            ==> arr =  ['bbb','123']
    <Link href={`/sports/ccc/456/qwer`}>/sports/ccc/456/qwer</Link>  ==> arr =  ['ccc','456','qwer']

*/
import { Suspense } from "react"

async function Asxzd({params}){

    const {arr} = await params
    console.log(arr)

    return <>
            <h1>sprots[[...arr]] Optional-Catch-all 세그먼트이지롱</h1>
            {/* undefined : false */}
            {arr ? arr.map((vv,i)=><div key={i}>{vv}</div>):<div>arr이 없습니다</div>}
        </>
}

export default function rtyu({params}){

    return <Suspense fallback={<div>대기중</div>}>
            <Asxzd params={params}/>
        </Suspense>
}