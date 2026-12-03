window.onkeydown=function(e){
    //console.log(`onkeydown ${e.keyCode}`)

    switch(e.keyCode){
        case 39:
            me.xx += 5
            break
        case 37:
            me.xx -= 5
            break
        case 38:
            me.yy -= 5
            break
        case 40:
            me.yy += 5
            break
    }

    if(me.xx < 0){  me.xx = 0  }
    if(me.xx+100 > 600){  me.xx = 600-100  }
    if(me.yy < 0){  me.yy = 0  }
    if(me.yy+100 > 500){  me.yy = 500-100  }
    console.log(`onkeydown ${me.xx} , ${me.yy}`)

    me.style.left=me.xx+"px"
    me.style.top=me.yy+"px"
}