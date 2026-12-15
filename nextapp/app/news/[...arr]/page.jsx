/*
    [...arr] : Catch-all 세그먼트

    <Link href={`/news`}>news</Link>
    기본 페이지는 [...arr] : Catch-all 세그먼트 에 진입하지 않는다
    그래서 필요한 경우 news/page.js 를 별도로 구성한다

    
    현재 위치 : app/news/[...arr]/page.jsx

    [...arr] : Catch-all 세그먼트 에 진입하는 Link
    <Link href={`/news/aaa`}>/news/aaa</Link>                   ==> arr =  ['aaa']
    <Link href={`/news/bbb/123`}>/news/bbb/123</Link>           ==> arr =  ['bbb','123']
    <Link href={`/news/ccc/456/qwer`}>/news/ccc/456/qwer</Link> ==> arr =  ['ccc','456','qwer']

    
*/
import { Suspense } from "react"

async function asdf({params}){

    const {arr} = await params
    console.log(arr)

    return <>
            <h1>news[...arrr] Catch-all 세그먼트이지롱</h1>
            {arr.map((vv,i)=><div key={i}>{vv}</div>)}
        </>
}

export default function rtyu({params}){

    return <Suspense fallback={<div>대기중</div>}>
            <asdf params={params}/>
        </Suspense>
}