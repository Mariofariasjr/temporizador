// Seleção de elementos
const display = document.getElementById('displayTempo');
const btnIniciar = document.getElementById('btnIniciar');
const btnPausar = document.getElementById('btnPausar');
const btnZerar = document.getElementById('btnZerar');
const btnModoEscuro = document.getElementById('btnModoEscuro');
const btnAutoReinicio = document.getElementById('btnAutoReinicio');
const inputMinutos = document.getElementById('minutosInput');
const inputSegundos = document.getElementById('segundosInput');

// Variáveis de controle
defaultAutoReinicio = true;
let totalSegundos = 0;
let tempoInicial = 60; // Guarda o tempo inicial para reinício automático
let intervalo = null;
let rodando = false;
let autoReinicioAtivo = defaultAutoReinicio;

// Áudio de alerta (local ou online)
const alertaSom = new Audio('a-risada-do-kiko.mp3');

alertaSom.volume = 0.7;
alertaSom.preload = 'auto';

// Atualiza o display
function atualizarDisplay() {
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  display.textContent = `${minutos.toString().padStart(2,'0')}:${segundos.toString().padStart(2,'0')}`;
}

// Função para mostrar erro visual
function mostrarErroInput(input, mensagem) {
  input.classList.add('invalido');
  console.log('❌ Erro no input:', mensagem);
  setTimeout(() => {
    input.classList.remove('invalido');
  }, 1000);
}

// Validação detalhada dos inputs
function validarEntrada(min, seg) {
  console.log('🔍 Validando entrada:', { minutos: min, segundos: seg });
  if (isNaN(min) || isNaN(seg)) {
    alert('❌ Por favor, insira apenas números válidos!');
    mostrarErroInput(inputMinutos, 'Minutos inválidos');
    mostrarErroInput(inputSegundos, 'Segundos inválidos');
    return false;
  }
  if (min < 0 || seg < 0) {
    alert('⚠ Valores negativos não são permitidos!\n\n• Minutos devem ser ≥ 0\n• Segundos devem ser ≥ 0');
    if (min < 0) mostrarErroInput(inputMinutos, 'Minutos negativos');
    if (seg < 0) mostrarErroInput(inputSegundos, 'Segundos negativos');
    return false;
  }
  if (seg > 59) {
    alert('⚠ Segundos inválidos!\n\n• Os segundos devem estar entre 0 e 59\n• Use os minutos para valores acima de 59 segundos');
    mostrarErroInput(inputSegundos, 'Segundos acima de 59');
    return false;
  }
  if (min === 0 && seg === 0) {
    alert('⏰ O tempo precisa ser maior que zero!\n\n• Digite pelo menos 1 minuto ou 1 segundo');
    mostrarErroInput(inputMinutos, 'Tempo zero');
    mostrarErroInput(inputSegundos, 'Tempo zero');
    return false;
  }
  if (min > 1440) {
    alert('🕐 Tempo muito longo!\n\n• O tempo máximo é 24 horas (1440 minutos)\n• Digite um valor menor');
    mostrarErroInput(inputMinutos, 'Minutos acima de 1440');
    return false;
  }
  console.log('✅ Entrada validada com sucesso!');
  return true;
}

// Event listeners para validação em tempo real
inputMinutos.addEventListener('input', function() {
  let valor = parseInt(this.value) || 0;
  if (valor < 0) {
    this.value = 0;
    console.log('🛠 Valor corrigido: negativo → 0');
  }
  if (valor > 1440) {
    this.value = 1440;
    console.log('🛠 Valor limitado: 1440 minutos (24 horas)');
  }
});
inputSegundos.addEventListener('input', function() {
  let valor = parseInt(this.value) || 0;
  if (valor < 0) {
    this.value = 0;
    console.log('🛠 Valor corrigido: negativo → 0');
  }
  if (valor > 59) {
    this.value = 59;
    console.log('🛠 Valor corrigido: >59 → 59');
  }
});

// Iniciar temporizador
function iniciar() {
  console.log('▶ Botão Iniciar pressionado');
  if (rodando) {
    console.log('⏳ Temporizador já está rodando');
    return;
  }
  const min = parseInt(inputMinutos.value) || 0;
  const seg = parseInt(inputSegundos.value) || 0;
  console.log('📥 Valores capturados:', { minutos: min, segundos: seg });
  if (!validarEntrada(min, seg)) {
    console.log('❌ Validação falhou - temporizador não iniciado');
    return;
  }
  totalSegundos = min * 60 + seg;
  tempoInicial = totalSegundos;
  rodando = true;
  document.querySelector('.temporizador').classList.add('temporizador-ativo');
  atualizarDisplay();
  intervalo = setInterval(() => {
    totalSegundos--;
    atualizarDisplay();
    if (totalSegundos <= 0) {
      tempoEsgotado();
    }
  }, 1000);
}

// Pausar temporizador
function pausar() {
  if (!rodando) return;
  clearInterval(intervalo);
  rodando = false;
  document.querySelector('.temporizador').classList.remove('temporizador-ativo');
  console.log('⏸ Temporizador pausado');
}

// Resetar temporizador
function zerar() {
  clearInterval(intervalo);
  totalSegundos = 0;
  rodando = false;
  atualizarDisplay();
  document.querySelector('.temporizador').classList.remove('temporizador-ativo');
  console.log('🔄 Temporizador resetado');
}

// Função para ações quando o tempo esgota
function tempoEsgotado() {
  console.log('🎯 Tempo esgotado! Executando ações finais...');
  clearInterval(intervalo);
  rodando = false;
  document.querySelector('.temporizador').classList.remove('temporizador-ativo');
  // Tocar som de alerta
  alertaSom.play().catch(error => {
    console.log('❌ Erro ao tocar som:', error);
  });
  // Mostrar alerta visual
  alert('⏰ TEMPO ESGOTADO!\n\nO temporizador chegou a zero.');
  // Reiniciar automaticamente se ativado
  if (autoReinicioAtivo) {
    console.log('🔄 Reiniciando temporizador automaticamente...');
    totalSegundos = tempoInicial;
    atualizarDisplay();
  }
  console.log('✅ Ações de tempo esgotado concluídas');
}

// Alternar modo escuro
function alternarModoEscuro() {
  console.log('🌙 Alternando modo escuro...');
  document.body.classList.toggle('modo-escuro');
  const estaModoEscuro = document.body.classList.contains('modo-escuro');
  btnModoEscuro.textContent = estaModoEscuro ? '☀ Modo Claro' : '🌙 Modo Escuro';
  localStorage.setItem('modoEscuro', estaModoEscuro);
  console.log('🎨 Modo escuro:', estaModoEscuro ? 'ATIVADO' : 'DESATIVADO');
}

btnModoEscuro.addEventListener('click', alternarModoEscuro);

// Alternar reinício automático
btnAutoReinicio.addEventListener('click', function() {
  autoReinicioAtivo = !autoReinicioAtivo;
  this.textContent = autoReinicioAtivo ? '🔄 Reinício Auto: ON' : '⏹ Reinício Auto: OFF';
  console.log('🔄 Reinício automático:', autoReinicioAtivo ? 'ATIVADO' : 'DESATIVADO');
});

// Event listeners
btnIniciar.addEventListener('click', iniciar);
btnPausar.addEventListener('click', pausar);
btnZerar.addEventListener('click', zerar);

// Carregar preferência do modo escuro
function carregarPreferencias() {
  const modoEscuroSalvo = localStorage.getItem('modoEscuro');
  if (modoEscuroSalvo === 'true') {
    document.body.classList.add('modo-escuro');
    btnModoEscuro.textContent = '☀ Modo Claro';
    console.log('💾 Preferência carregada: Modo escuro ativado');
  }
}
carregarPreferencias();

// Inicializa display
atualizarDisplay();
