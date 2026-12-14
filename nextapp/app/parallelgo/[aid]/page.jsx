import { Suspense } from "react"


async function AidGoGO({params}) {
    const {aid} = await params

    return (<h1>[aid]/page.jsx 입니다.</h1>)
}



export default async function fn({params}){
    // Suspens : parans 로드가 끝날때까지 대기
    return(
        <>
            <Suspense fallback={<div>페이지내용불러오는중...</div>}>
                <AidGoGO params={params}/>
            </Suspense>
        </>
    )
}