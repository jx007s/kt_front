import React, { useEffect, useState } from 'react';

function NoticeDetailGo(props) {

    let {bb, fn} = props

    const [eTitle, setETitle] = useState(bb.title)
    const [eContent, setEContent] = useState(bb.content)

    //bb : 부모가 보내는 props 가 변경되었을때 리렌더링 시켜야 한다.

    useEffect(()=>{
        console.log("Detail useEffect 실행")
        setETitle(bb.title)
        setEContent(bb.content)
    },[bb])

    function upGo(){
        console.log("upGo 실행")
        /*
        fn(bb.aid, {eTitle, eContent})
        */
    }
    

    return (
        <>
            <h3>공지사항 상세이지롱ㅎㄱㄱㄷㅎㄷㄱ</h3>
            <div>id:{bb.aid}</div>
            <div>제목:
                <input type="text" value={eTitle} 
                    onChange={(e)=>setETitle(e.target.value)}/>
            </div>
            <div>내용:
                <input type="text" value={eContent} 
                     onChange={(e)=>setEContent(e.target.value)} />
            </div>
            <div><button  onClick={()=>fn(bb.aid, {eTitle, eContent})}>수정</button></div>
        </>
    )
}

export default NoticeDetailGo;