import { createRoot } from 'react-dom/client'
import Zxcv from './App.jsx'
import Bbb from './bbb.jsx'
/*

import시 객체명을 대문자로 시작
App.jsx 파일에서 보내주는 함수객체를 Zxcv으로 인지

App.jsx 파일은 함수 qwer 를 정의하고
기본 export(내보내기)로 qwer 

Zxcv -> ./App.jsx -> qwer

하위 컴포넌트를 사용하기 위해서는 import 하여 컴포넌트를 정의하고
원하는 부모 컴포넌트에 종속한다

리액트의 객체 리턴은 반드시 1개로 묶어서 처리
리액트의 객체는 열기 닫기가 반드시 쌍으로 있어야 한다.
<></> 1개로 리턴하되 태그로 인지 하지 않는다
*/


createRoot(document.getElementById('root')).render(
  <>
    <Bbb />
    <br />
    <Zxcv />
  </>
)
