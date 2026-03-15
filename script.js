function carregar() {
var msg = window.document.getElementById('msg')
var img = document.getElementById('foto')
var data= new Date()
var hora = data.getHours()

if(hora >= 7 && hora < 12){
    img.src = 'midia/fotodia.jpg'
    document.body.style.background ="#c4b22c"
msg.innerHTML = `Agora são ${hora} horas. Bom dia!`
} else if (hora >= 12 && hora <= 18){
img.src = 'midia/fototarde.jpg'
document.body.style.background = '#545415'
msg.innerHTML =`Agora são ${hora} horas. Boa tarde`
} else {
img.src = 'midia/fotonoite.jpg'
 document.body.style.background ='#072321'
msg.innerHTML = `Agora são ${hora} horas. Boa noite`
}
}

