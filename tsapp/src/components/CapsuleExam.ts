export default class CapsuleExam{

    readonly pname:string
    private jum:number[]
    private tot:number = 0
    private avg:number = 0

    constructor(pname:string, kor:string, eng:string, mat:string){

        this.pname = pname
        this.jum = [parseInt(kor), parseInt(eng), parseInt(mat)]
        this.calc()
    }
    private calc(){
        this.tot = 0
        for (const j of this.jum) {
            this.tot += j
        }
        this.avg = this.tot / this.jum.length
    }

    getKor(){
        return this.jum[0]
    }
    getEng(){
        return this.jum[1]
    }
    getMat(){
        return this.jum[2]
    }
    getTot(){
        return this.tot
    }
    getAvg(){
        return Math.round(this.avg)
    }

    toString(){
        return `${this.pname} , ${this.jum} , ${this.tot} , ${this.avg}`
    }
}