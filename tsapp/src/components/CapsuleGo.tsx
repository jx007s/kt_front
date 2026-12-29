import React from 'react';

/*
캡슐화 : 멤버변수에 데이터를 유효한 값을 대입하거나, 호출만 하고자 할때
멤버변수 : 정보은닉 (private)
메소드 : 멤버변수에 접근 (public)
    호출 : getter
    대입 : setter
*/

class CapAAA{

    readonly pid:String //상수화
    private age:number          //정보은닉 , getter, setter
    private marriage:boolean    //정보은닉 , getter  : 상수로 사용
    private hobby:string[]      //정보은닉 , getter, setter
    tel:string

    constructor(pid:String, age:number ,marriage:boolean,tel:string, ...hobby:string[]){
        this.pid = pid  //생성자에서 대입가능
        this.age = age
        this.marriage = marriage
        this.hobby = hobby
        this.tel = tel
    }

    // getter : get + 변수명(변수명첫글자를 대문자로 처리)
    getAge(){
        console.log("getAge() 실행")
        return this.age
    }
    // 변수 타입 : boolean :  is + 변수명(변수명첫글자를 대문자로 처리)
    isMarriage(){
        console.log("isMarriage() 실행")
        return this.marriage
    }

    // 배열의 주소 리턴 : 배열 원소 접근 가능
    getHobby(){
        console.log("getHobby() 실행")
        return this.hobby
    }

    //배열 원소 리턴
    getHobby2(i:number){
        console.log(`getHobby2() 실행 ${i}`)
        let res = "잘못된접근입니다."
        if(i<this.hobby.length){
            res = this.hobby[i]
        }
        
        return res
    }

    // setter : 메소드명  - set + 변수명(변수명첫글자를 대문자로 처리)
    //          매개변수 : 멤버변수와 같은 타입 혹은 변환 가능한 타입
    setAge(age:number){
        console.log(`setAge() 실행 ${age}`)
        if(age >= 200 || age <0){
            console.log(`당신은 시간여행자`)
            return
        }
        this.age = age
    }

    setHobby(i:number, ee:string){
        console.log(`setHobby 실행 ${i}, ${ee}`)
         if(i>=this.hobby.length){
            console.log('잘못된 접근입니다')
            return
        }
        this.hobby[i] = ee
    }


    toString(){
        return `CapAAA : ${this.pid} , ${this.age} , ${this.marriage}, ${this.tel} , ${this.hobby}`
    }
}

let mm1 = new CapAAA("aaa",27,false,"010-1111-1111", "영화","소설","게임")
//mm1.pid = 'bbb'               readonly
//mm1.age = 31                  private 
//mm1.marriage = true           private
//mm1.hobby = ['코딩','디버깅']  private
mm1.tel = "010-2222-2222"
console.log(`pid : ${mm1.pid}`)
// console.log(`age : ${mm1.age}`)              private
console.log(`getAge() : ${mm1.getAge()}`)
//mm1.getAge() = 45
// console.log(`marriage : ${mm1.marriage}`)    private
console.log(`isMarriage() : ${mm1.isMarriage()}`)
// console.log(`hobby : ${mm1.hobby}`)          private
console.log(`getHobby() : ${mm1.getHobby()}`)
mm1.getHobby()[1] = "판타지"
console.log(`getHobby2(0) : ${mm1.getHobby2(0)}`)
//mm1.getHobby2(0) = "개발"
console.log(`getHobby2(4) : ${mm1.getHobby2(4)}`)
console.log(`tel : ${mm1.tel}`)
mm1.setAge(19)
mm1.setAge(99999)
mm1.setAge(-12345)
mm1.setHobby(2,"GTA6")
mm1.setHobby(5,"낚시")
console.log(`mm1 : ${mm1}`)
function CapsuleGo() {
    return (
        <>
            <h2>CapsuleGo 입니다</h2>
        </>
    );
}

export default CapsuleGo;