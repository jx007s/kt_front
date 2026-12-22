import React from 'react';

function Calc2(props) {
    let a1 = 10     
    //let a2: number = 20     // javascript 이므로 (typescript가 아니므로) 타입지정불가
    let a3 = 30
    a1 = 11
    a3 = "엄마상어"         // 자료형이 동적이어서 number-> string 으로 대입가능
    
    
    return (
        <div>
            <h2>Calc2 입니다</h2>
            <div>a1:{a1}</div>
            <div>a3:{a3}</div>
        </div>
    );
}

export default Calc2;