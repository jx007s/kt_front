
function aaa(){
  let arr = [
    {go:"/info", title:"회사소개"},
    {go:"/gallery", title:"갤러리"},
    {go:"/product", title:"제품"},
    {go:"/center", title:"고객센터"}
  ]

  return (<>
    <h1>Page.js 입니다</h1>
    {/* <a href="/info">회사소개</a>
    <a href="/gallery">갤러리</a>
    <a href="/product">제품</a>
    <a href="/center">고객센터</a> */}
    {arr.map((vv,i)=><a key={i} href={vv.go}>{vv.title}</a>)}
  </>)
}


export default aaa

/*
thirdapp 생성
기본 - 두번째앱니다
학교소개
학생목록
시험목록

*/
