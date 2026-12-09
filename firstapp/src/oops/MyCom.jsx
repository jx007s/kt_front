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
            msg:"아기상어"
        }
    }

    // Component 클래스의 render() 재정의
    render(){
        return <>
            <h1>MyCom 입니다</h1>
            <div>cnt : {this.state.cnt}</div>
            <div>msg : {this.state.msg}</div>
        </>
    }

}

export default MyCom

