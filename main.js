// IUmportar as dependencias necesssarias do electron
const { app, BrowserWindow } = require('electron')

// funções para criar a janela principal janela
function criarJanela() {
    const janela = new BrowserWindow({  
        width: 700,
        height: 800,
    })
    
    janela.loadFile('pagina_principal.html')

}

app.whenReady().then(criarJanela)