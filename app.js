let listaAmigos = []

function agregarAmigo() {
     if ( (document.getElementById("amigo")).value != "" ) {

        listaAmigos.push ((document.getElementById("amigo")).value);
        (document.getElementById("amigo")).value = "";
        asignarNumerosfrontend ('ul', `${listaAmigos.join("<br>")}`);

     } else {
        
        alert ("Por favor, dame un nombre válido")
}
}

function sortearAmigo() {
    if (listaAmigos.length > 0) { 
    
        asignarNumerosfrontend ('ul', '')
        let Indexamigo = Math.floor ((Math.random()*listaAmigos.length))
        asignarNumerosfrontend ('ul1', `Tu amigo secreto es ${listaAmigos [Indexamigo]}`)

    } else {
        alert ('Tienes que darme amigos para sortear ʕಠಿᴥಠʔ')
    }

}

function asignarNumerosfrontend (elemento, texto) {
    let varModifHTML = document.querySelector(elemento); 
    varModifHTML.innerHTML = texto
}   