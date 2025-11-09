const avanca = document.querySelectorAll('.btn-proximo');
const jumpscare = document.getElementById('jumpscare');
const videoJumpscare = document.getElementById('videoJumpscare');

avanca.forEach(button => {
  button.addEventListener('click', function(){
    if(this.classList.contains('errado')){
      mostrarJumpscare();
      return;
    }
    const atual = document.querySelector('.ativo');
    const proximoPasso = 'passo-' + this.getAttribute('data-proximo');

    atual.classList.remove('ativo');
    document.getElementById(proximoPasso).classList.add('ativo');
  });
});

function mostrarJumpscare() {
  jumpscare.classList.add('mostrar');
  videoJumpscare.currentTime = 0;
  videoJumpscare.play();

  setTimeout(() => {
    jumpscare.classList.remove('mostrar');
    videoJumpscare.pause();
  }, 5000); // ajuste para duração do vídeo
}
