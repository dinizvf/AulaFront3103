function removerUltimo() {
      const lista = document.getElementById("lista");
      const ultimoItem = lista.lastElementChild;

      if (ultimoItem) {
        lista.removeChild(ultimoItem); // Remove o último item
      }
    }