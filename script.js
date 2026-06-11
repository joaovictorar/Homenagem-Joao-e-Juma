const PASSWORD = 'princesa';
// Como vocês começaram em 15 de outubro e já têm 11 anos, deixei 2014 como ano base.
// Se quiser ajustar, troque apenas o ano abaixo.
const START_DATE = new Date('2014-10-15T00:00:00');

const lockScreen = document.getElementById('lockScreen');
const site = document.getElementById('site');
const input = document.getElementById('passwordInput');
const enterBtn = document.getElementById('enterBtn');
const errorMsg = document.getElementById('errorMsg');
const bgMusic = document.getElementById('bgMusic');
const playMusicBtn = document.getElementById('playMusicBtn');

function enterSite() {
  if (input.value.trim().toLowerCase() !== PASSWORD) {
    errorMsg.textContent = 'Senha errada, Vida. Tente de novo ❤️';
    input.value = '';
    return;
  }
  lockScreen.style.display = 'none';
  site.classList.remove('hidden');
  window.scrollTo(0, 0);
  tryPlayMusic();
  startTypingLetter();
}

enterBtn.addEventListener('click', enterSite);
input.addEventListener('keydown', e => { if (e.key === 'Enter') enterSite(); });
playMusicBtn.addEventListener('click', tryPlayMusic);

function tryPlayMusic() {
  bgMusic.volume = 0.55;
  bgMusic.play().then(() => {
    playMusicBtn.textContent = '🎵 Nossa música está tocando';
  }).catch(() => {
    playMusicBtn.textContent = '🎵 Toque aqui para ouvir nossa música';
  });
}

function updateCounter() {
  const now = new Date();
  let years = now.getFullYear() - START_DATE.getFullYear();
  let anniversaryThisYear = new Date(now.getFullYear(), START_DATE.getMonth(), START_DATE.getDate());
  if (now < anniversaryThisYear) years--;
  const lastAnniversary = new Date(START_DATE.getFullYear() + years, START_DATE.getMonth(), START_DATE.getDate());
  let months = (now.getFullYear() - lastAnniversary.getFullYear()) * 12 + now.getMonth() - lastAnniversary.getMonth();
  let lastMonthDate = new Date(lastAnniversary);
  lastMonthDate.setMonth(lastAnniversary.getMonth() + months);
  if (now < lastMonthDate) { months--; lastMonthDate.setMonth(lastMonthDate.getMonth() - 1); }
  const days = Math.floor((now - lastMonthDate) / (1000 * 60 * 60 * 24));
  const hours = now.getHours();
  document.getElementById('years').textContent = years;
  document.getElementById('months').textContent = months;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
}
updateCounter();
setInterval(updateCounter, 60000);

const letter = `11 anos.

Às vezes eu paro para pensar em tudo que vivemos e percebo que nossa história é muito maior do que qualquer foto poderia mostrar.

Vivemos momentos lindos, momentos simples, momentos difíceis e fases que testaram o nosso amor.

Passamos mais de 5 anos morando longe um do outro. Foram anos de saudade, de espera, de vontade de estar perto, de contar os dias para o próximo encontro.

Mas nem a distância conseguiu diminuir o que eu sinto por você.

Pelo contrário. Ela mostrou que o nosso amor era verdadeiro.

Nós crescemos juntos. Mudamos. Amadurecemos. Erramos. Aprendemos. E mesmo depois de tanto tempo, eu continuo escolhendo você.

Eu amo sua força, seu sorriso, seu jeito, sua dedicação, sua beleza, sua fé e a mulher incrível que você é.

Tenho orgulho de você, das suas conquistas e de tudo que ainda vai viver.

E quero que você nunca esqueça: você é muito amada.

Amada nos dias bons.
Amada nos dias difíceis.
Amada quando está perto.
Amada quando está longe.
Amada em cada detalhe.

Se os últimos 11 anos foram importantes, eu tenho certeza de que os próximos serão ainda mais bonitos.

Ainda teremos dificuldades, mas juntos vamos vencer.

Porque sempre vencemos.

Eu te amo, Vida.

Feliz Dia dos Namorados.`;
let typed = false;
function startTypingLetter() {
  if (typed) return;
  typed = true;
  const el = document.getElementById('typedLetter');
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += letter.charAt(i);
    i++;
    if (i >= letter.length) clearInterval(timer);
  }, 28);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function createHeart() {
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = Math.random() > .5 ? '❤️' : '✨';
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (Math.random() * 14 + 14) + 'px';
  h.style.animationDuration = (Math.random() * 5 + 6) + 's';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 11000);
}
setInterval(createHeart, 900);
