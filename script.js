// Quando abrir o app
window.onload = function() {
  carregarStatus();
  carregarMeta();
  atualizarStreak();
  atualizarProgresso();
  atualizarXP();
  gerarMissao();
  gerarTreino();
  gerarEstudo();
  carregarHistorico();
  criarGrafico();
  analisarIA();
};

// Marcar tarefas
function marcar(tipo) {
  if (localStorage.getItem(tipo) === "Concluído ✅") return;

  localStorage.setItem(tipo, "Concluído ✅");
  document.getElementById(tipo + "Status").innerText = "Concluído ✅";

  atualizarProgresso();
  ganharXP();
}

// Carregar status
function carregarStatus() {
  ["treino", "estudo", "alimentacao"].forEach(tipo => {
    let status = localStorage.getItem(tipo);
    if (status) {
      document.getElementById(tipo + "Status").innerText = status;
    }
  });
}

// Meta
function salvarMeta() {
  let meta = document.getElementById("metaInput").value;
  localStorage.setItem("meta", meta);
  document.getElementById("metaTexto").innerText = "Meta: " + meta;
}

function carregarMeta() {
  let meta = localStorage.getItem("meta");
  if (meta) {
    document.getElementById("metaTexto").innerText = "Meta: " + meta;
  }
}

// 🔥 SISTEMA DE STREAK
function atualizarStreak() {
  let hoje = new Date().toDateString();
  let ultimoDia = localStorage.getItem("ultimoDia");
  let streak = localStorage.getItem("streak") || 0;

  if (ultimoDia !== hoje) {
    streak++;
    localStorage.setItem("streak", streak);
    localStorage.setItem("ultimoDia", hoje);
  }

  let streakElemento = document.getElementById("streak");
  if (streakElemento) {
    streakElemento.innerText = "🔥 Sequência: " + streak + " dias";
  }
}

function atualizarProgresso() {
  let total = 3;
  let feitas = 0;

  ["treino", "estudo", "alimentacao"].forEach(tipo => {
    let status = localStorage.getItem(tipo);
    if (status === "Concluído ✅") {
      feitas++;
    }
  });

  let porcentagem = Math.floor((feitas / total) * 100);

  document.getElementById("barraProgresso").style.width = porcentagem + "%";
  document.getElementById("porcentagem").innerText = porcentagem + "% concluído";
}
function ganharXP() {
  let xp = parseInt(localStorage.getItem("xp")) || 0;
  let nivel = parseInt(localStorage.getItem("nivel")) || 1;

  xp += 10;

  if (xp >= 100) {
    xp = 0;
    nivel++;
    alert("🔥 Você subiu de nível! Agora é nível " + nivel);
  }

  localStorage.setItem("xp", xp);
  localStorage.setItem("nivel", nivel);

  atualizarXP();
}

function atualizarXP() {
  let xp = parseInt(localStorage.getItem("xp")) || 0;
  let nivel = parseInt(localStorage.getItem("nivel")) || 1;

  document.getElementById("xp").innerText = "⚡ XP: " + xp + " / 100";
  document.getElementById("nivel").innerText = "🪖 Nível: " + nivel;
}
let tempo = 1500; // 25 minutos em segundos
let timer;

let tempo = 1500; // 25 min
let timer;
let modo = "estudo"; // estudo ou descanso

function iniciarTimer() {
  if (timer) return;

  timer = setInterval(() => {
    tempo--;

    let minutos = Math.floor(tempo / 60);
    let segundos = tempo % 60;

    document.getElementById("tempo").innerText =
      String(minutos).padStart(2, '0') + ":" +
      String(segundos).padStart(2, '0');

    if (tempo <= 0) {
      clearInterval(timer);
      timer = null;

      if (modo === "estudo") {
        tocarSom();
tocarSom();
enviarNotificacao("Hora do descanso 😌", "Você concluiu o estudo!");
alert("📚 Estudo finalizado! Hora do descanso 😌");
        modo = "descanso";
        tempo = 300; // 5 min
      } else {
        tocarSom();
tocarSom();
enviarNotificacao("Volta pro foco 😈", "O descanso acabou!");
alert("🔥 Descanso acabou! Volta pro foco 😈");
        modo = "estudo";
        tempo = 1500; // volta pra 25 min
      }

      iniciarTimer(); // reinicia automático
    }

  }, 1000);
}

function pausarTimer() {
  clearInterval(timer);
  timer = null;
}

  }, 1000);
}

function pausarTimer() {
  clearInterval(timer);
  timer = null;
}
function tocarSom() {
  let som = document.getElementById("somAlerta");
  som.play();
}
const missoes = [
  "Fazer 30 flexões",
  "Estudar por 1 hora",
  "Beber 2L de água",
  "Correr por 10 minutos",
  "Acordar cedo",
  "Ficar 1h sem celular"
];

function gerarMissao() {
  let hoje = new Date().toDateString();
  let ultimaMissao = localStorage.getItem("dataMissao");

  if (ultimaMissao !== hoje) {
    let aleatoria = missoes[Math.floor(Math.random() * missoes.length)];
    localStorage.setItem("missao", aleatoria);
    localStorage.setItem("dataMissao", hoje);
    localStorage.setItem("missaoCompleta", "nao");
  }

  document.getElementById("missaoTexto").innerText =
    localStorage.getItem("missao");
}

function completarMissao() {
  let completa = localStorage.getItem("missaoCompleta");

  if (completa === "sim") {
    alert("Missão já concluída hoje 😎");
    return;
  }

  localStorage.setItem("missaoCompleta", "sim");

  // ganha XP extra
  let xp = parseInt(localStorage.getItem("xp")) || 0;
  xp += 30;

  localStorage.setItem("xp", xp);

  atualizarXP();

  alert("🔥 Missão completa! +30 XP");
}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
function ativarNotificacoes() {
  Notification.requestPermission().then(permissao => {
    if (permissao === "granted") {
      alert("🔔 Notificações ativadas!");
    }
  });
}

function enviarNotificacao(titulo, mensagem) {
  if (Notification.permission === "granted") {
    new Notification(titulo, {
      body: mensagem,
      icon: "https://cdn-icons-png.flaticon.com/512/190/190411.png"
    });

    // Vibração (se suportado)
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
    }
  }
}
const treinos = [
  "20 flexões + 30 abdominais + 10 min corrida",
  "15 flexões + 40 abdominais + 5 tiros de corrida",
  "25 flexões + prancha 1 min + 15 min caminhada",
  "30 abdominais + 20 agachamentos + 10 min corrida",
  "10 flexões + 10 burpees + 20 abdominais"
];

function gerarTreino() {
  let hoje = new Date().toDateString();
  let ultimoTreino = localStorage.getItem("dataTreino");

  if (ultimoTreino !== hoje) {
    let aleatorio = treinos[Math.floor(Math.random() * treinos.length)];
    localStorage.setItem("treinoDia", aleatorio);
    localStorage.setItem("dataTreino", hoje);
    localStorage.setItem("treinoFeito", "nao");
  }

  document.getElementById("treinoDia").innerText =
    localStorage.getItem("treinoDia");
}

function concluirTreino() {
  let feito = localStorage.getItem("treinoFeito");

  if (feito === "sim") {
    alert("Treino já concluído hoje 💪");
    return;
  }

  localStorage.setItem("treinoFeito", "sim");

  // ganha XP extra
  let xp = parseInt(localStorage.getItem("xp")) || 0;
  xp += 20;

  localStorage.setItem("xp", xp);

  atualizarXP();

  alert("🔥 Treino concluído! +20 XP");
}
const estudos = [
  "Português: interpretação de texto",
  "Matemática: regra de três",
  "Direito: Constituição Federal",
  "Raciocínio lógico: sequência numérica",
  "Português: gramática básica",
  "Matemática: porcentagem",
  "Direito: direitos e deveres"
];

function gerarEstudo() {
  let hoje = new Date().toDateString();
  let ultimoEstudo = localStorage.getItem("dataEstudo");

  if (ultimoEstudo !== hoje) {
    let aleatorio = estudos[Math.floor(Math.random() * estudos.length)];
    localStorage.setItem("estudoDia", aleatorio);
    localStorage.setItem("dataEstudo", hoje);
    localStorage.setItem("estudoFeito", "nao");
  }

  document.getElementById("estudoDia").innerText =
    localStorage.getItem("estudoDia");
}

function concluirEstudoDia() {
  let feito = localStorage.getItem("estudoFeito");

  if (feito === "sim") {
    alert("Estudo já concluído hoje 📚");
    return;
  }

  localStorage.setItem("estudoFeito", "sim");

  // ganha XP extra
  let xp = parseInt(localStorage.getItem("xp")) || 0;
  xp += 25;

  localStorage.setItem("xp", xp);

  atualizarXP();

  alert("🔥 Estudo concluído! +25 XP");
}
function salvarHistorico() {
  let hoje = new Date().toLocaleDateString();

  let treino = localStorage.getItem("treino") === "Concluído ✅" ? "✔️" : "❌";
  let estudo = localStorage.getItem("estudo") === "Concluído ✅" ? "✔️" : "❌";
  let alimentacao = localStorage.getItem("alimentacao") === "Concluído ✅" ? "✔️" : "❌";

  let registro = `${hoje} - 🏋️ ${treino} 📚 ${estudo} 🍽️ ${alimentacao}`;

  let historico = JSON.parse(localStorage.getItem("historico")) || [];

  // evita duplicar no mesmo dia
  if (!historico.find(item => item.includes(hoje))) {
    historico.push(registro);
    localStorage.setItem("historico", JSON.stringify(historico));
  }
}
function carregarHistorico() {
  let lista = document.getElementById("historicoLista");
  lista.innerHTML = "";

  let historico = JSON.parse(localStorage.getItem("historico")) || [];

  historico.slice().reverse().forEach(item => {
    let li = document.createElement("li");
    li.innerText = item;
    lista.appendChild(li);
  });
}
function marcar(tipo) {
  if (localStorage.getItem(tipo) === "Concluído ✅") return;

  localStorage.setItem(tipo, "Concluído ✅");
  document.getElementById(tipo + "Status").innerText = "Concluído ✅";

  atualizarProgresso();
  ganharXP();
  salvarHistorico();
  carregarHistorico();
}
function criarGrafico() {
  let historico = JSON.parse(localStorage.getItem("historico")) || [];

  let labels = [];
  let dados = [];

  historico.forEach(item => {
    let partes = item.split(" - ");
    let data = partes[0];

    let pontos = 0;

    if (item.includes("🏋️ ✔️")) pontos++;
    if (item.includes("📚 ✔️")) pontos++;
    if (item.includes("🍽️ ✔️")) pontos++;

    labels.push(data);
    dados.push(pontos);
  });

  const ctx = document.getElementById("grafico").getContext("2d");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Evolução diária",
        data: dados,
        borderColor: "#a855f7",
        backgroundColor: "rgba(168,85,247,0.2)",
        tension: 0.4
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: "white"
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "white" }
        },
        y: {
          ticks: { color: "white" },
          beginAtZero: true,
          max: 3
        }
      }
    }
  });
}
function analisarIA() {
  let historico = JSON.parse(localStorage.getItem("historico")) || [];

  let totalDias = historico.length;
  let diasPerfeitos = 0;

  historico.forEach(item => {
    if (
      item.includes("🏋️ ✔️") &&
      item.includes("📚 ✔️") &&
      item.includes("🍽️ ✔️")
    ) {
      diasPerfeitos++;
    }
  });

  let mensagem = "";

  if (totalDias === 0) {
    mensagem = "Comece hoje. Disciplina não espera.";
  } else {
    let desempenho = diasPerfeitos / totalDias;

    if (desempenho === 1) {
      mensagem = "🔥 Nível ELITE. Continue assim!";
    } else if (desempenho >= 0.7) {
      mensagem = "💪 Você está indo bem, mas pode melhorar.";
    } else if (desempenho >= 0.4) {
      mensagem = "⚠️ Falta disciplina. Foque mais.";
    } else {
      mensagem = "💀 Você está falhando. Reaja agora.";
    }
  }

  document.getElementById("iaTexto").innerText = mensagem;
}