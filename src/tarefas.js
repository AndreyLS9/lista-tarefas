export function adicionarTarefa(tarefas, titulo) {
  const texto = titulo.trim();
  if (!texto) return tarefas;
  const id = tarefas.length ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;
  return [...tarefas, { id, titulo: texto, concluida: false }];
}

export function alternarTarefa(tarefas, id) {
  return tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t));
}

export function removerTarefa(tarefas, id) {
  return tarefas.filter((t) => t.id !== id);
}

export function contarPendentes(tarefas) {
  return tarefas.filter((t) => !t.concluida).length;
}