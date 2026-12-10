import { Component } from "react";


class MyCom extends Component{

    constructor(props){
        super(props);   //부모생성자실행 - Component 생성자 실행
        console.log("MyCom 생성자 실행")

        // const [cnt , ??] =  useState(1)
        // const [msg , ??] =  useState("아기상어")
        // hook의 useState 역할
        this.state={
            cnt:1,
            tot:100,
            msg:"아기상어"
        }
    }

    meth_1(num){
        console.log(`meth_1 실행 ${num}`)

        // state 변경 : 매개변수1을 키배열로 처리한다
        this.setState(
            //매개변수1
            {
                cnt:this.state.cnt+num,
                tot:this.state.tot+10
            },
            //매개변수2 : state 변경 후 후속작업
            ()=>{
                console.log(`state 변경완료`)
            }
        )
    }

    meth_2(){
        // state 대신 id 를 가져와 사용
        const msgInput = document.getElementById("msgInput")
        this.setState({
            msg:msgInput.value
        })
        msgInput.value = ''
    }

    // Component 클래스의 render() 재정의
    render(){
        return <>
            <h1>MyCom 입니다</h1>
            <div>cnt : {this.state.cnt}</div>
            <div>tot : {this.state.tot}</div>
            <div>msg : {this.state.msg}</div>
            <button onClick={()=>this.meth_1(1)}>cnt증가</button>
            <button onClick={()=>this.meth_1(-1)}>cnt감소</button>
            <br/>
            <input id="msgInput"></input>
            <button onClick={()=>this.meth_2()}>msg 전송</button>
        </>
    }

}

export default MyCom

