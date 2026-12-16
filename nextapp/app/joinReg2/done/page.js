import { Suspense } from "react"

async function DoneDDD({searchParams}){
    const params = await searchParams
    //console.log(params)
    return <><h3>{params.aid}님 등록되었습니다</h3>
        <img src="/qqq/chicken.png"/>
    </>
}

export default function DoneAAA({searchParams}){
    return <Suspense fallback={<div>대기중</div>}>
                <DoneDDD searchParams={searchParams}/>
        </Suspense>
}