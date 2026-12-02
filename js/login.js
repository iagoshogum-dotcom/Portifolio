const formLog = document.querySelector("#form")
const lembrarSenha = document.querySelector("#lembrar")
const keyBanco = "bancoUsuarios"
const BD_USUARIOS = JSON.parse(localStorage.getItem(keyBanco)) || []
const keySessao ="lembraUser"
const emailUsuario = document.querySelector("#email-usuario")




window.addEventListener("DOMContentLoaded", () => {
    const usuarioLogado = JSON.parse(localStorage.getItem(keySessao))
    if (usuarioLogado){
        emailUsuario.value = usuarioLogado.usuario
        senha.value = usuarioLogado.senha
        lembrarSenha.checked = true
    }
})


formLog.addEventListener("submit", (e) => {
    e.preventDefault()
    const avisoLog = document.querySelector("#aviso-log")

    const validaUserMail = BD_USUARIOS.some( (uganda) => uganda.email === emailUsuario.value.trim().toLowerCase() || uganda.usuario === emailUsuario.value.trim().toLowerCase() && uganda.senha === senha.value.trim()  ) 

    

    if (!validaUserMail){
        avisoLog.textContent = "Senha ou usuario incorretos"
        avisoLog.style.color = "red"
        return
    }
    
    if (lembrarSenha.checked) {
        const usuarioSalvo = {
            usuario:emailUsuario.value.trim().toLowerCase(),
            senha:senha.value.trim()            
        }
        localStorage.setItem(keySessao, JSON.stringify(usuarioSalvo))
    }else{
        localStorage.removeItem(keySessao)
    }

    formLog.reset()
    avisoLog.textContent = "Login realizado"
    avisoLog.style.color = "green"
    let contador = 1
    let tempoRed = setInterval(() => {
        if (contador == 3) {
            clearInterval(tempoRed)
            window.location.href = "index.html"
        }
            avisoLog.textContent += "."
            contador ++
    }, 367);
    
})