class Produto {
  constructor(){
    this.nomeDisplay = document.querySelector('#card-nome');
    this.preview = document.querySelector('#card-preview');
    this.estaAtivo = true; 
  }

  atualizarTexto(novoTexto) {
    this.nomeDisplay.textContent = novoTexto; 
  }

  mudaCor(novaCor) {
    this.preview.style.backgroundColor = novaCor;
  }

  alternarStatus() {
    this.estaAtivo = !this.estaAtivo; 
    
    if (this.estaAtivo) {
      this.preview.classList.remove('inativo');
      this.preview.classList.add('ativo');
    } else {
      this.preview.classList.remove('ativo');
      this.preview.classList.add('inativo');
    }
  }
}

const produto = new Produto();

document.querySelector('#in-nome').addEventListener('input', (event) => {
  produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-cor').addEventListener('input', (event) => {
  produto.mudaCor(event.target.value); 
});

document.querySelector('#card-preview').addEventListener('contextmenu', (event) => {
  event.preventDefault();
  produto.alternarStatus();
});