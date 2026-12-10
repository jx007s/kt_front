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
import OAAA from './oops/ClaAAA'
import ClaExtends from './oops/ClaExtends'
import ClaOver from './oops/ClaOver'
import ClaOverriding from './oops/ClaOverriding'
import MyCom from './oops/MyCom'
import ClaLifeCycle from './oops/ClaLifeCycle'
import ReduxGo from './ReduxGo'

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
      <NoticeGo/>  
      <OAAA/>
      <ClaExtends/>
      <ClaOver/>
      <ClaOverriding/>
      <MyCom/>
      <ClaLifeCycle/>
    */
    }
    
    
    

    <ReduxGo/>
    

  </>
)
