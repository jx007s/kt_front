"use client"    //서버사이드렌더링 하지 않고 클라이언트사이드렌더링 


//  '/queryclient?pname=zxcv&kor=87&eng=67' 진입

import {useRouter, useSearchParams} from "next/navigation";   // 페이지 이동과 관련
import { useEffect, useState } from "react";

function page(props) {

    const shParams = useSearchParams()  // Next.js의 props.searchParams 와 같은 기능
                            // URL의 쿼리를 가져오는 객체

    // get("쿼리이름")  : 쿼리값 호출
    const pname = shParams.get("pname")

    // 지연처리 될 수 있으므로 useEffect로 다 마운트 된 후 확인요망
    //console.log(`shParams.get("pname") : ${pname}`)

    useEffect(()=>{
        console.log(`useEffect 실행 ${pname}, ${shParams.get("kor")}, ${shParams.get("eng")}`)
    },[])

    const router = useRouter()  //페이지 이동할 수 있는 객체 생성하여 변수로 대입
    const [age, setAge] = useState(0)
    const [mmm, setMmm] = useState(false)


    function fn_1(){
        console.log("fn_1 실행")
        router.push(`/querygo?aid=bbb&age=34&marriage=true`)
        //  NextJS 가 이렇게 변환시켜서 접근한다
        // <querygo serarchParams={aid:bbb, age:34 ,marriage:true} />
        // router.push(URL) :  Link 와 같은 기능
    }

    function fn_2(){
        const aidInput = document.querySelector("#aidInput")
        console.log(`fn_2 실행 : ${aidInput.value}  ${age} ${mmm}`)
        
        let ttt = `/querygo?aid=${aidInput.value}&age=${age}&marriage=${mmm}`
        router.push(ttt)
        // router.push(URL) :  Link 와 같은 기능

        aidInput.value=""
    }

    function fn_3(){
        const aidInput = document.querySelector("#aidInput")
        //console.log(`fn_3 실행 : ${aidInput.value}  ${age} ${mmm}`)

        /*
        const nnParams = new URLSearchParams()  // 쿼리문을 생성할 수 있는 객체
        // 1. 쿼리문 name, value를 set() 을 이용하여 추가
                    //name , value
        nnParams.set("aid",aidInput.value)
        nnParams.set("age",age)
        nnParams.set("marriage",mmm)
        */

            //2. 생성시 name, value 설정
            // key 배열로 구성하여 생성자에 매개변수로 입력
        const nnParams = new URLSearchParams({
            "aid":aidInput.value,
            "age":age,
            "marriage":mmm
        })

        // nnParams.toString() : 쿼리 문자열 출력 aid=%E3%84%B7%E3%85%88%E3%84%B9%E3%84%B9%E3%85%88&age=45&marriage=true
        console.log(`fn_3 실행 : ${nnParams.toString()}`)

        router.push(`/querygo?${nnParams.toString()}`)
        // router.push(URL) :  Link 와 같은 기능

        aidInput.value=""
    }

    return (
        <div>
            <h2>querygoclient 입니다</h2>
            <button onClick={fn_1}>fn_1</button>
            <div>aid : <input id="aidInput"/></div>
            <div>age : <input value={age} onChange={(e)=>setAge(e.target.value)} /></div>
            <div>marriage : <input type="radio" name="marriage" onClick={()=>{setMmm(true)}}/>기혼
                            <input type="radio" name="marriage" onClick={()=>{setMmm(false)}}/>미혼
            </div>
            <button onClick={fn_2}>fn_2</button>
            <button onClick={fn_3}>fn_3</button>

        </div>
    );
}


export default page;

/*
    queryexamgo<-- 입력된 점수와 총점, 평균 출력 ,  queryexamclient <---- 점수 입력

*/