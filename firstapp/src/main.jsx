import { createRoot } from 'react-dom/client'

import Calc from './components/basic/Calc'
import Control from './components/basic/Control'
import Repp from './components/basic/Repp'
import Diary from './components/basic/Diary'

//1개의 파일에서 2개의 컴포넌트 임포트
import { Asdf11, Qwer11 } from './components/propgo/AAA'
import PrMem from './components/propgo/PrMem'


createRoot(document.getElementById('root')).render(
  <>
    {
      /*
      <Calc/>
      <Calc/>
      <Control/>
      <Repp/>
      <Diary/>
      <Asdf11/>
      <Qwer11/>
    */
    }
      {/* 하위컴포넌트에 props(속성)으로 데이터 대입 */}
      <PrMem pname="정우성" age={43} marriage={true} />
      <PrMem pname="정좌성" age={23} marriage={false} />
      <PrMem pname="정남성" age={37} marriage={true} />
      <PrMem pname="정중성" age={19} marriage={false} />
      <PrMem pname="북두신성" age={26} marriage={true} />

    

  </>
)
