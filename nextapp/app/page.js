import Link from "next/link"


function aaa(){
  let arr = [
    {go:"/info", title:"회사소개"},
    {go:"/gallery", title:"갤러리"},
    {go:"/product", title:"제품"},
    {go:"/center", title:"고객센터"}
  ]

  let products = ["tv","phone","tablet","car"]

  return (<>
    <h1>Page.js 입니다</h1>
    <a href="/info">회사소개</a>
    <a href="/gallery">갤러리</a>
    <a href="/center">고객센터</a>
    {/* {arr.map((vv,i)=><a key={i} href={vv.go}>{vv.title}</a>)} */}
    {/* {arr.map((vv,i)=><Link key={i} href={vv.go}>{vv.title}</Link>)}  */}
    <hr/>
    {/* <a href="/product/tv/list">tv</a>
    <a href="/product/phone/list">phone</a>
    <a href="/product/tablet/list">table</a>
    <a href="/product/car/list">car</a> */}
    {products.map((vv,i)=><Link key={i} href={`/product/${vv}/list`}>{vv}</Link>)}
    {/* car는 없는 목록으로 에러유발 */}
    <hr/>
    <Link href={`/parallelgo`}>parallelgo</Link>
    <h2>catch-all</h2>
    <Link href={`/news`}>news</Link>
    <Link href={`/news/aaa`}>/news/aaa</Link>
    <Link href={`/news/bbb/123`}>/news/bbb/123</Link>
    <Link href={`/news/ccc/456/qwer`}>/news/ccc/456/qwer</Link>
    <h2>Optional-catch-all</h2>
    <Link href={`/sports`}>/sports</Link>
    <Link href={`/sports/aaa`}>/sports/aaa</Link>
    <Link href={`/sports/bbb/123`}>/sports/bbb/123</Link>
    <Link href={`/sports/ccc/456/qwer`}>/sports/ccc/456/qwer</Link>
    <h2>query</h2>
    <Link href={`/querygo?aid=aaa&age=27&marriage=true`}>/querygo</Link>
    <Link href={`/queryclient?pname=zxcv&kor=87&eng=67`}>/queryclient</Link>
    <Link href={`/joinForm`}>/joinForm</Link>
    <h2>fetch</h2>
    <Link href={`/fetchgo`}>/fetchgo</Link>
    <Link href={`/fetchgo2`}>/fetchgo2</Link>
    <Link href={`/fetchgo3`}>/fetchgo3</Link>
    <Link href={`/downgo`}>/downgo</Link>
    <h2>style</h2>
    <Link href={`/stylego`}>/stylego</Link>
    <Link href={`/stylego/scssgo`}>/stylego/scssgo</Link>
    <Link href={`/stylego/stcompgo`}>/stylego/stcompgo</Link>
  </>)
}


export default aaa

