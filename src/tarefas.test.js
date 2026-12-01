import { describe, it, expect } from "vitest";
import {
  adicionarTarefa,
  alternarTarefa,
  removerTarefa,
  contarPendentes,
} from "./tarefas.js";

describe("lista de tarefas", () => {
  it("adiciona uma tarefa", () => {
    const r = adicionarTarefa([], "Estudar DevOps");
    expect(r).toHaveLength(1);
    expect(r[0].titulo).toBe("Estudar DevOps");
    expect(r[0].concluida).toBe(false);
  });

  it("ignora tarefa vazia", () => {
    expect(adicionarTarefa([], "   ")).toEqual([]);
  });

  it("alterna o estado de conclusão", () => {
    const lista = adicionarTarefa([], "Teste");
    const r = alternarTarefa(lista, lista[0].id);
    expect(r[0].concluida).toBe(true);
  });

  it("remove uma tarefa", () => {
    const lista = adicionarTarefa([], "Teste");
    expect(removerTarefa(lista, lista[0].id)).toEqual([]);
  });

  it("conta tarefas pendentes", () => {
    let lista = adicionarTarefa([], "A");
    lista = adicionarTarefa(lista, "B");
    lista = alternarTarefa(lista, lista[0].id);
    expect(contarPendentes(lista)).toBe(1);
  });
});