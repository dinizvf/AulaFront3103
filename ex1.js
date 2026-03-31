function mostrarTecnologias() {
    var lista = document.getElementById("listaTecnologias");
    var itens = lista.getElementsByTagName("li");

    var todas = "";

    for (var i = 0; i < itens.length; i++) {
        todas += itens[i].textContent;

        if (i < itens.length - 1) {
            todas += ", ";
        }
    }

    document.getElementById("campoall").value = todas;
}

function contarTecnologias() {
    var lista = document.getElementById("listaTecnologias");
    var itens = lista.getElementsByTagName("li");

    var quantidade = itens.length;

    document.getElementById("resultado").value = quantidade;
}S