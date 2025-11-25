document.addEventListener('DOMContentLoaded', () => {
    // Verifica se a modal existe nesta página antes de tentar inicializar
    const modalEl = document.getElementById('editarModal');
    if (!modalEl) return;

    const modal = new bootstrap.Modal(modalEl);
    const form = document.getElementById('formNota');
    const alertContainer = document.getElementById('alertContainer');
    let disciplinaAtual = '';
    let acaoAtual = '';

    function showAlert(message, type = 'success') {
      const alert = document.createElement('div');
      alert.className = `alert alert-${type} alert-dismissible fade show`;
      alert.role = 'alert';
      alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      `;
      alertContainer.appendChild(alert);
      setTimeout(() => {
        // remove automaticamente após 4s
        try { bootstrap.Alert.getOrCreateInstance(alert).close(); } catch (e) { alert.remove(); }
      }, 4000);
    }

    // Delegation: pega todos os botões e abre modal com os dados
    document.querySelectorAll('.editar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        disciplinaAtual = btn.dataset.disciplina;
        acaoAtual = btn.dataset.action;
        document.getElementById('disciplinaInput').value = disciplinaAtual;
        document.getElementById('acaoInput').value = acaoAtual;

        if (acaoAtual === 'editar') {
          document.getElementById('notaInput').value = btn.dataset.nota;
          document.getElementById('editarModalLabel').textContent = 'Editar Nota';
        } else {
          document.getElementById('notaInput').value = '';
          document.getElementById('editarModalLabel').textContent = 'Adicionar Nota';
        }

        modal.show();
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const matricula = document.getElementById('matriculaInput').value;
      const nota = document.getElementById('notaInput').value;
      const acao = document.getElementById('acaoInput').value;
      const endpoint = acao === 'editar' ? '/atualizar-nota' : '/adicionar-nota';

      if (nota === '' || isNaN(nota) || nota < 0 || nota > 100) {
        showAlert('Informe uma nota válida entre 0 e 100.', 'danger');
        return;
      }

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ matricula, disciplina: disciplinaAtual, nota })
        });

        if (response.ok) {
          // Atualiza a linha na tabela
          const btn = document.querySelector(`.editar-btn[data-disciplina="${CSS.escape(disciplinaAtual)}"]`);
          if (btn) {
            const linha = btn.closest('tr');
            linha.querySelector('.nota-valor').textContent = nota;
            // transformar botão para "Editar"
            btn.textContent = 'Editar';
            btn.dataset.action = 'editar';
            btn.dataset.nota = nota;
            btn.classList.remove('btn-success');
            btn.classList.add('btn-primary');
          }

          modal.hide();
          showAlert(`Nota ${acao === 'editar' ? 'atualizada' : 'adicionada'} com sucesso!`, 'success');
        } else {
          // tentar mostrar mensagem do servidor se houver
          let text = await response.text();
          showAlert('Erro: ' + (text || 'ao salvar nota'), 'danger');
        }
      } catch (err) {
        console.error(err);
        showAlert('Falha na comunicação com o servidor.', 'danger');
      }
    });
});
