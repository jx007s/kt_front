import React, { useState } from 'react';

function NoticeListGo(props) {
    let {aa, fn, delFn} = props    // 부모로 부터 data와 fn 함수 받아옴
    

    function selectId(e){
        //console.log(e)
        fn(e)   // 전달받은 부모 함수 호출
    }
    return (
        <>
            <h3>공지사항 목록이지롱</h3>
            <ul>
                {aa.map((vv,i)=>
                    <div key={i}>
                        {vv.title}
                        <button onClick={()=>selectId(vv.aid)}>{vv.aid}선택</button>
                        <button onClick={()=>delFn(vv.aid)}>{vv.aid}삭제</button>
                    </div>)
                }
            </ul>
        </>
    );
}

export default NoticeListGo;