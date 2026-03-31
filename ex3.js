
    function adicionarTecnologia() {
      const input = document.getElementById("inputTecnologia");
      const valor = input.value.trim();

      if (valor === "") {
        alert("Digite uma tecnologia!");
        return;
      }
      const li = document.createElement("li");
      li.textContent = valor;
      document.getElementById("listaTecnologias").appendChild(li);
      input.value = "";
    }