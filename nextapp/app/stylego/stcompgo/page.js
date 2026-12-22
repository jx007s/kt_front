import React from 'react';
// npm install styled-components 설치 후 사용가능
import styled from 'styled-components';

// styled-components 를 이용하여 butten 컴포넌트 정의
//  color:#f00; 스타일을 지정가능
const MyBtn1 = styled.button`
    color:#f00;
`;
let cc2 = "#00f"

const MyBtn2 = styled.button`
    color:${cc2};
`;


const MyBtn3 = styled.button`
    color:${(props)=>props.ccc};
`;


// MyBtn1 을 확장하여 정의
const RRBtn = styled(MyBtn1)`
    border-radius:50%;
`;


//속성부여
const MyInput = styled.input.attrs({size:10, maxLength:9})`
    background-color:#ff0;
`

const MyBig = styled.div`
    width:200px;
    height:300px;
    border:1px solid #888;
`;

function page(props) {
    return (
        <>
        <h2>stcompgo 입니다</h2>
        <MyBtn1>버튼1</MyBtn1>
        <MyBtn2>버튼2</MyBtn2>
        <MyBtn3 ccc={'#0f0'}>버튼3</MyBtn3>
        <MyBtn1 as="div">버튼4</MyBtn1>
        {/* as : 컴포넌트 종류를 div로 변경 */}
        <RRBtn>버튼rr</RRBtn>
        <input></input>
        <MyInput/>
        <MyBig>

            
        </MyBig>
        </>
    );
}

export default page;