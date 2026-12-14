import { Suspense } from "react"

async function AidGoGO({ppp}) {
    const {aid} = await ppp
    console.log(aid)

    return (<h2>모달 jsx 입니다. {aid}</h2>)
}

export default function fn({params}){
    // Suspens : parans 로드가 끝날때까지 대기
    //console.log("진입하냐???")
    return(
        <>
            <Suspense fallback={<div>페이지내용불러오는중...</div>}>
                <AidGoGO ppp={params}/>
            </Suspense>
        </>
    )
}
