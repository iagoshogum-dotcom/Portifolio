
// animação esqueleto cadastro

const palco = document.getElementById('palco')
const email = document.getElementById('email')
const usuario = document.getElementById('usuario')
const senha = document.getElementById('senha')
const confirmarSenha = document.getElementById('confirmar-senha')
const pupilas = document.getElementById('pupilas')
const exemplo = document.getElementById('exemplo')

function olharPara(x, y) {
    pupilas.style.transform = `translate(${x}px, ${y}px)`
}
document.addEventListener('mousemove', (e) => {
    if (palco.classList.contains('digitando')) return
    const dx = (e.clientX / innerWidth - 0.5) * 2
    const dy = (e.clientY / innerHeight - 0.5) * 2
    olharPara(dx * 4, dy * 5)
}) 


const frase = 'iago@exemplo.com'
let timerBalao = null
let i = 0

function iniciarBalao() {
    clearInterval(timerBalao) 
    i = 0 
    timerBalao = setInterval(() => {
        i = (i + 1) % (frase.length + 10) 
        exemplo.textContent = frase.slice(0, Math.min(i, frase.length)) 
    }, 120) 
}
function pararBalao() {
    clearInterval(timerBalao) 
    exemplo.textContent = '' 
}


let cabecaFora = false 
let timerFim = null 

function arremessarCabeca() {
    clearTimeout(timerFim) 
    palco.classList.remove('devolvendo', 'sem-cabeca', 'feliz') 
    palco.classList.add('arremessando') 
    cabecaFora = true 
}

function ficarFeliz() {
    clearTimeout(timerFim)
    pararDanca()
    pararBalao()
    palco.classList.remove('digitando', 'arremessando', 'devolvendo', 'sem-cabeca')
    cabecaFora = false

    palco.classList.add('feliz')
}

function devolverCabeca() {
    if (!cabecaFora) return 
    clearTimeout(timerFim) 
    palco.classList.remove('arremessando', 'sem-cabeca', 'feliz') 
    palco.classList.add('devolvendo') 

    timerFim = setTimeout(() => {
        palco.classList.remove('devolvendo') 
        cabecaFora = false 
    }, 2600) 
}


email.addEventListener('focus', () => {
    palco.classList.add('digitando') 
    olharPara(0, 5) 
    iniciarBalao() 
}) 
email.addEventListener('blur', () => {
    palco.classList.remove('digitando') 
    olharPara(0, 0) 
    pararBalao() 
}) 


const musica = new Audio('audios\\They added peak 😭🔥 (Jimmy Jr. Dracula x Fortnite) - Partinacs.mp3') 
musica.loop = true 
musica.volume = 0.5 

const senhasSecretas = ['thriller', 'triller'] 
let dancando = false 

function iniciarDanca() {
    dancando = true 
    palco.classList.remove('arremessando', 'devolvendo', 'feliz') 
    palco.classList.add('sem-cabeca', 'dancando') 
    musica.currentTime = 0 
    musica.play().catch(() => { }) 
}

function pararDanca() {
    dancando = false 
    palco.classList.remove('dancando',) 
    musica.pause() 
}


senha.addEventListener('input', () => {
    const secreta = senhasSecretas.includes(senha.value.trim().toLowerCase()) 
    if (secreta && !dancando) iniciarDanca() 
    else if (!secreta && dancando) pararDanca() 
}) 
senha.addEventListener('focus', arremessarCabeca) 
senha.addEventListener('blur', () => {
    pararDanca() 
    devolverCabeca() 
}) 

document.getElementById('form').addEventListener('submit', (e) => e.preventDefault()) 


const cursor = document.querySelector('.cursor') 
const somClick = new Audio('audios/juniorsoundays-ui-sound-24-527861.mp3') 
somClick.volume = 0.4 

let ultimoRastro = 0 

document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.pageX - 7.5) + 'px' 
    cursor.style.top = (e.pageY - 7.5) + 'px' 

    const agora = Date.now() 
    if (agora - ultimoRastro < 30) return 
    ultimoRastro = agora 

    const rastro = document.createElement('div') 
    rastro.className = 'rastro' 
    rastro.style.left = (e.pageX - 4) + 'px' 
    rastro.style.top = (e.pageY - 4) + 'px' 
    document.body.appendChild(rastro) 
    rastro.addEventListener('animationend', () => rastro.remove()) 
}) 

document.addEventListener('click', () => {
    somClick.currentTime = 0 
    somClick.play().catch(() => { }) 

    cursor.classList.remove('cursor-expand') 
    void cursor.offsetWidth 
    cursor.classList.add('cursor-expand') 
}) 

cursor.addEventListener('animationend', (e) => {
    if (e.animationName === 'expandirCursor') {
        cursor.classList.remove('cursor-expand') 
    }
}) 








// sistema cadastro
const formCad = document.getElementById('form') 
const avisoCad = document.getElementById('aviso-senha') 

const keyBanco = 'bancoUsuarios' 
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || [] 

formCad.addEventListener('submit', (e) => {
    e.preventDefault() 
    avisoCad.textContent = '' 

    const nomeUsuario   = usuario.value.trim().toLowerCase() 
    const emailDigitado = email.value.trim().toLowerCase() 
    const senhaDigitada = senha.value 

    if (!nomeUsuario || !emailDigitado || !senhaDigitada) {
        avisoCad.textContent = 'Preencha todos os campos!'
        avisoCad.style.color = 'red' 
        return 
    }

    if (senhaDigitada !== confirmarSenha.value) {
        avisoCad.textContent = 'As senhas não coincidem!' 
        avisoCad.style.color = 'red' 
        return 
    }

    const usuarioExiste = BD_USUARIOS.some((u) => u.usuario === nomeUsuario) 
    const emailExiste   = BD_USUARIOS.some((u) => u.email === emailDigitado) 

    if (usuarioExiste) {
        avisoCad.textContent = 'Usuário já cadastrado!' 
        avisoCad.style.color = 'red' 
        return 
    }
    if (emailExiste) {
        avisoCad.textContent = 'E-mail já cadastrado!' 
        avisoCad.style.color = 'red' 
        return 
    }

    BD_USUARIOS.push({
        usuario: nomeUsuario,
        email: emailDigitado,
        senha: senhaDigitada
    }) 
    localStorage.setItem(keyBanco, JSON.stringify(BD_USUARIOS)) 

    formCad.reset() 
    avisoCad.textContent = 'Cadastro realizado com sucesso!' 
    ficarFeliz()
    avisoCad.style.color = 'green'
     setTimeout(() => {
        window.location.href = 'login.html'
},3000)})
