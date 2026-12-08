import React, { useState } from 'react';
import NoticeListGo from './NoticeListGo';
import NoticeDetailGo from './NoticeDetailGo';
import NoticeWriteGo from './NoticeWriteGo';

/*


    Create, Read, Update, Delete

    게시판
    목록,상세,추가,수정,삭제

    NoticeGo

        ==> aa:arr(전체데이터), fn:mainIdGo(디테일에서 보여줄 aid 선택함수)
      - NoticeListGo(컨포넌트) 
           ==> aa : map 이용한 화면처리
                     ==> button ==> fn:mainIdGo==> 선택한 aid 알려주기

        ==> bb:nowData(상세데이터) fn:updateGo(전체데이터중 선택한 데이터 변경함수)
      - NoticeDetailGo(컨포넌트)
           ==> bb : 화면처리
           ==> fn : updateGo ==> 선택aid 와 변경할 데이터
        

    
    mainIdGo(함수)==> nowData 변경

    updateGo(함수) ==> 전체데이터중 선택한 데이터 변경 : arr 중 aid가 같은 데이터 변경
    
    
*/


function NoticeGo(props) {

    const [arr, setArr] = useState([
        {
            aid:1,
            title:"제목1",
            content:"내용1"
        },
        {
            aid:2,
            title:"제목2",
            content:"내용2"
        },
        {
            aid:3,
            title:"제목3",
            content:"내용3"
        }
    ])

    const [nowData, setNowData] = useState(arr[0])
    const [maxId, setMaxId] = useState(4)   //추가할때 사용할 id

    //console.log(arr)

    
    function mainIdGo(aid){
        console.log(`mainIdGo 실행 ${aid}`)

        for (const vv of arr) {
            if(vv.aid == aid){
                console.log(`nowData 확인 ${vv.aid} ${vv.title} ${vv.content}`)
                setNowData(vv)
            }
        }
    }

    function updateGo(aid, upData){
        /*
        let dd = {
            aid:aid,
            title:upData.eTitle,
            content:upData.eContent
        }
        setNowData(dd)
        console.log(`updateGo 실행 `)
        console.log(dd)
        */

        let newArr = []
        for (const vv of arr) {
            if(vv.aid == aid){
                vv.title = upData.eTitle
                vv.content = upData.eContent
            }
            newArr.push(vv)
        }
        console.log(newArr)
        setArr(newArr)
    }

    function insertGo(insertData){
        console.log(`insertGo 실행`)
        //console.log(insertData)
        
        // 새로운 데이터 생성
        const newData = {
            aid : maxId,
            title : insertData.title,
            content : insertData.content
        }
        //console.log(newData)

        //새로운 데이터를 추가한 새로운 배열
        const newArr = [...arr, newData]
        console.log(newArr)
        setArr(newArr)  //배열변경
        
        setMaxId(maxId+1)
    }

    return (
        <>
            <h2>공지사항 입니다</h2>
            <NoticeWriteGo fn={insertGo}/>
            {/* 함수를 props.fn 으로 보낸다(부모함수를 하위컴포넌트에 전달) */}
            <NoticeListGo aa={arr} fn={mainIdGo}/>

            <NoticeDetailGo bb={nowData} fn={updateGo}/>
        </>
    );
}

export default NoticeGo;