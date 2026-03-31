
    function destacarItens() {
      const itens = document.querySelectorAll("#lista li");

      itens.forEach(function(item) {
        item.style.color = "purple";
      });
    }