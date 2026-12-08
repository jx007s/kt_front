import { createRoot } from 'react-dom/client'

import Calc from './components/basic/Calc'
import Control from './components/basic/Control'
import Repp from './components/basic/Repp'
import Diary from './components/basic/Diary'

//1개의 파일에서 2개의 컴포넌트 임포트
import { Asdf11, Qwer11 } from './components/propgo/AAA'
import PrMem from './components/propgo/PrMem'
import PrMemList from './components/propgo/PrMemList'
import BBB from './components/propgo/BBB'
import UseEffectGo from './components/propgo/UseEffectGo'
import ExamList from './components/propgo/ExamList'
import EffectWatch from './components/propgo/EffectWatch'
import UseMemoGo from './components/propgo/UseMemoGo'
import NoticeGo from './components/notice/NoticeGo'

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
      <PrMemList/>
      <BBB/>
      <UseEffectGo/>
      <ExamList/>
      <EffectWatch/>
      <UseMemoGo/>
    */
    }
    <NoticeGo/>  

    

  </>
)
