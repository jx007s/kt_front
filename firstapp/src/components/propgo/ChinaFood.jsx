import React from 'react';

function ChinaFood(props) {

    console.log("props.dd", props.dd)

    let {kind,title,price} = props.dd  // 키배열을 분할하여 각 변수로 처리
    console.log(kind,title,price)
    return (
        <div>
            <h3>중식입니다.</h3>
            <div>종류:{props.dd.kind}</div>
            <div>이름:{props.dd.title}</div>
            <div>가격:{props.dd.price}</div>

            <hr />
            <div>종류2:{kind}</div>
            <div>이름2:{title}</div>
            <div>가격2:{price}</div>
        </div>
    );
}

export default ChinaFood;