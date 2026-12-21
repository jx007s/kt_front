import React from 'react';
import my from './my.module.scss';
import './my2.css';

function page(props) {
    return (
        <>
            <h2>scssgo 입니다</h2>
            <main className='gen'>
                <div>gen _ div 입니다
                    <h3>gen _ div _ h3입니다</h3>
                    <div>gen _ div _ div 입니다</div>
                    <span>gen _ div _ span입니다</span>
                </div>
            </main>  
            <main className={my.mm}>
                <div>mm _ div 입니다
                    <h3>mm _ div _ h3입니다</h3>
                    <div>mm _ div _ div 입니다</div>
                    <span>mm _ div _ span입니다</span>
                </div>
            </main>

            <main className={my.mm2}>
                <div>mm2 _ div 입니다
                    <h3>mm2 _ div _ h3입니다</h3>
                    <div>mm2 _ div _ div 입니다</div>
                    <span>mm2 _ div _ span입니다</span>
                </div>
            </main>

            <h3>연산</h3>  
            <main className={my.mm3}>
                <div>mm3 _div1</div>
                <div>mm3 _div2</div>
                <div>mm3 _div3</div>
               
            </main>

            <h3>믹스인</h3>
            <main className={my.mm4}>
                <div>mm4 _div1</div>
                <div>mm4 _div2</div>
                <div>mm4 _div3</div>
                <div>mm4 _div4</div>
               
            </main>

            <h3>함수</h3>
            <main className={my.mm5}>
                <div>mm5 _div1</div>
                <div>mm5 _div2</div>
                <div>mm5 _div3</div>
               
            </main>

            <h3>if</h3>
            <main className={my.mm6}>
                <div>mm6 _div1</div>
                <div>mm6 _div2</div>
                <div>mm6 _div3</div>
                <div>mm6 _div4</div>
                <div>mm6 _div5</div>
               
            </main>

            <h3>for</h3>
            <main className={my.mm7}>
                <div>mm7 _div1</div>
                <div>mm7 _div2</div>
                <div>mm7 _div3</div>
                <div>mm7 _div4</div>
                <div>mm7 _div5</div>   
            </main>


            <h3>each</h3>
            <main className={my.mm8}>
                <div>mm8 _div1</div>
                <div>mm8 _div2</div>
                <div>mm8 _div3</div>
                <div>mm8 _div4</div>
            </main>

        </>
    );
}

export default page;