
    function adicionarDisciplina() {
      const input = document.getElementById("inputDisciplina");
      const valor = input.value.trim();

      if (valor === "") {
        alert("Digite uma disciplina!");
        return;
      }

      const li = document.createElement("li");
      li.textContent = valor;

      document.getElementById("listaDisciplinas").appendChild(li);

      input.value = "";
    }
