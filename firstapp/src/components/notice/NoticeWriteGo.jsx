import React, { useState } from 'react';

function NoticeWriteGo({fn}) {  //  {fn}   props.fn 을 변수로 받음

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')

    function writeGo(e){
        e.preventDefault() //submit 자동실행을 차단한다(페이지갱신 안함)
        console.log('writeGo 실행')
        fn({title, content})        //추가할 데이터 NoticeGo 에 전송
        setTitle('')
        setContent('')
    }

    return (
        <>
            <h3>공지사항 쓰기이지롱</h3>
            <form onSubmit={writeGo}>
                <div>제목 : <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} /></div>
                <div>내용 : <input type="text" value={content} onChange={(e)=>setContent(e.target.value)}/></div>
                <button type='submit'>추가</button>

            </form>
        </>
    );
}

export default NoticeWriteGo;