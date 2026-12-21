import React from 'react';
import './st1.css'  //@import "tailwindcss"; 추가
import './st2.module.css'
import s3 from './st3.module.css'
// import s5 from './st5.css'
import s7 from './st7.module.scss'

function page(props) {
    return (
        <>
            <h2>stylego 입니다</h2>
            <div className='bb1'>box1</div>
            <div className='bb2'>box2</div>
            <div className='bb3'>box3</div>
            <div className={s3.bb4}>box4</div>
            {/* st3-module__bdft0a__bb4 클래스이름을 해시코드로 변환하여 자동으로 처리
                중첩을 막는다
             */}
            {/* <div className={s5.bb5}>box5</div> 
                파일명.module.css  module.css 로 처리해야 변수 및 해시코드 사용가능
            */}
            <div className="text-2xl">box6</div>
            {/* 
            
            tailwind.css 적용 : css 를 별도로 선언하지 않고 
            문자열로 지정가능 - tailwind.css에 설정된 내용으로 지정
            st1.css 에 @import "tailwindcss"; 추가하여 사용
            */}
            <div className={s7.bb7}>box7</div>
            <div className={s7.bb8}>box8</div>
            <div className={s7.bb9}>box9</div>
        </>
    );
}

export default page;