import Link from "next/link"

export default function nnn(){
    return(<>
        <h1>여기가 아닌가벼</h1>
        {/* <a href="/">홈으로</a>  브라우저 갱신 F5 누른것과 같다(새로고침) */}
        <Link href="/">홈으로</Link>
        {/* 이동 및 렌더링 (브라우저 갱신 안함, 새로고침 안함)*/}
    </>)
}