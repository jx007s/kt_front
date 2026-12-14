import Link from "next/link"

function ppp(){

    return <>
        <h2>parallelgo Page 이지롱</h2>
        <Link href={"/parallelgo/1234"}>parallelgo/1234</Link>
        <Link href={`/parallelgo/김수현천재`}>parallelgo/김수현천재</Link>
    </>
}

export default ppp;