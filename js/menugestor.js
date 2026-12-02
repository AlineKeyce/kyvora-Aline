document.addEventListener('DOMContentLoaded', function () {
  // Atualiza horário da última sincronização de telemetria
  const badgeAtualizacao = document.getElementById('ultimaAtualizacao');
  if (badgeAtualizacao) {
    const agora = new Date();
    const horaFormatada = agora.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    badgeAtualizacao.textContent = `Monitoramento Ativo • Atualizado às ${horaFormatada}`;
  }

  // Registra navegação do gestor no armazenamento de sessão para rastreabilidade
  const cardsMenu = document.querySelectorAll('.kyvora-menu-card');
  cardsMenu.forEach(function (card) {
    card.addEventListener('click', function () {
      const moduloSelecionado = card.getAttribute('data-modulo');
      if (moduloSelecionado) {
        sessionStorage.setItem('kyvora_ultimo_modulo', moduloSelecionado);
      }
    });
  });

  // Limpa sessão ao clicar em Sair
  const btnSair = document.getElementById('btnSair');
  if (btnSair) {
    btnSair.addEventListener('click', function () {
      sessionStorage.clear();
    });
  }
});