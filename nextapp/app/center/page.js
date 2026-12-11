function aaa(){

  let arr = [
    "첫번째 공지입니다",
    "휴무일 일정안내",
    "직급변경 대상자",
    "급여"
  ]

  return (<>
    <h1>center 입니다</h1>
    {arr.map((vv,i)=><div key={i}>{vv}</div>)}
  </>)
}


export default aaa