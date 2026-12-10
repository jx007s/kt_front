import React, { Component } from 'react';

class SubComp extends Component{

    componentDidMount(){  //컴포넌트 첫번째 결합시
        console.log(`componentDidMount`)
    }

    componentWillUnmount(){// 컴포넌트 결합 해제 직전시
        console.log("componentWillUnmount")
    }


    render() {
        const rr = null  // null 인데 속성 .abcd 호출하여 에러유도
        //return <div>{rr.abcd}</div>


        return (
            <>
            <h2>SubComp 입니다.</h2>
            </>
        );
    }
}


class ClaLifeCycle extends Component {

    constructor(pppp){
        super(pppp)
        console.log("1. 생성자--------------------------")

        this.state = {
            vv: true,
            cnt : 0,
            hasError : false
        }
    }

    // this.setState 실행시 자동 호출 - render() 메소드 실행전 호출
    shouldComponentUpdate(nextProps, nextState){
        console.log(`shouldComponentUpdate ${nextProps} ${nextState}`)
        console.log(`${nextState.cnt}`) //cnt 변화됨

        if(nextState.cnt%2==0){
            return true
        }else{
            return false        //렌더링 실행 유무 
        } 
    }

    

    componentDidUpdate(prevProps,prevState){
        // component 업데이트 이후 실행 - 리렌더링시 실행
        console.log(`componentDidUpdate ${prevProps} ${prevState} `)
        console.log(prevProps)
        console.log(prevState) // 변경전 state 값 호출
    }

    componentDidCatch(err, info){
        // 자식 컴포넌트 화면렌더 에러시 
        console.log(`componentDidCatch `)
        console.log(err)
        console.log(info)
    }


    render() {
        console.log("2. render 실행------------------")
        return (
            <>
                <h1>ClaLifeCycle 입니다</h1>
                <div>vv:{this.state.vv}</div>
                <div>cnt:{this.state.cnt}</div>
                <button onClick={()=>this.setState({cnt:this.state.cnt+1})}>cnt증가</button>
                {this.state.vv && <SubComp/>}
                <button onClick={()=>this.setState({vv:!this.state.vv})}>Sub보이기</button>
            </>
        );
    }
}

export default ClaLifeCycle;