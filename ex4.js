
    function mostrarPrimeiro() {
      const lista = document.getElementById("lista");
      const primeiro = lista.firstElementChild;

      if (primeiro) {
        document.getElementById("resultado").value = primeiro.textContent;
      }
    }

    function mostrarUltimo() {
      const lista = document.getElementById("lista");
      const ultimo = lista.lastElementChild;

      if (ultimo) {
        document.getElementById("resultado").value = ultimo.textContent;
      }
    }