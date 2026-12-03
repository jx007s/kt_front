var me, enemy
window.onload=function(){
    me = document.querySelector("#me")
    me.xx = 300 //초기값
    me.yy = 150
    me.style.left=me.xx+"px"
    me.style.top=me.yy+"px"

    enemy = document.querySelector("#enemy")
    enemy.xx = 50 //초기값
    enemy.yy = 250

    //기본 거리 및 방향
    enemy.dx = 3
    enemy.dy = 3
    enemy.style.left=enemy.xx+"px"
    enemy.style.top=enemy.yy+"px"

    //timer()
    setInterval(timer,30)
}
function timer(){

    if(enemy.yy+100 > 500 || enemy.yy < 0){ 
        enemy.dy *= -1
    }
    if(enemy.xx+100 > 600 || enemy.xx < 0){ 
        enemy.dx *= -1
    }

    enemy.xx += enemy.dx
    enemy.yy += enemy.dy

    enemy.style.left=enemy.xx+"px"
    enemy.style.top=enemy.yy+"px"
}

