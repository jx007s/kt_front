import React from 'react';
import { Suspense } from 'react';



async function Werty({searchParams}){

    const params = await searchParams

    return <>
            <h3>joinReg 이지롱</h3>
            <div>aid : {params.aid}</div>
            <div>age : {params.age}</div>
            <div>marriage : {params.marriage}</div>
            </>
}


function page({searchParams}) {
    return (
        <Suspense fallback={<div>대기중</div>}>
            <Werty searchParams={searchParams}/>
        </Suspense>
    );
}

export default page;