import React, { useState } from 'react';

function NoticeListGo(props) {
    let {aa, fn} = props    // 부모로 부터 data와 fn 함수 받아옴
    const [arr, setArr] = useState(aa)

    function selectId(e){
        //console.log(e)
        fn(e)   // 전달받은 부모 함수 호출
    }
    return (
        <>
            <h3>공지사항 목록이지롱</h3>
            <ul>
                {arr.map((vv,i)=>
                    <div key={i}>
                        {vv.title}
                        <button onClick={()=>selectId(vv.aid)}>{vv.aid}선택</button>
                    </div>)
                }
            </ul>
        </>
    );
}

export default NoticeListGo;