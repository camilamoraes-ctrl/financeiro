import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function FinanceApp() {
  const [receitas, setReceitas] = useState([]);
  const [despesas, setDespesas] = useState([]);
  const [valor, setValor] = useState("");
  const [descricao, setDescricao] = useState("");

  const addReceita = () => {
    setReceitas([...receitas, { valor: Number(valor), descricao }]);
    setValor("");
    setDescricao("");
  };

  const addDespesa = () => {
    setDespesas([...despesas, { valor: Number(valor), descricao }]);
    setValor("");
    setDescricao("");
  };

  const totalReceitas = receitas.reduce((acc, r) => acc + r.valor, 0);
  const totalDespesas = despesas.reduce((acc, d) => acc + d.valor, 0);
  const saldo = totalReceitas - totalDespesas;

  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">Controle Financeiro do Casal</h1>

      <Card>
        <CardContent className="p-4 grid gap-4">
          <h2 className="text-lg font-semibold">Adicionar Lançamento</h2>
          <Input
            placeholder="Descrição"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
          <Input
            placeholder="Valor"
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
          <div className="flex gap-2">
            <Button onClick={addReceita}>Adicionar Receita</Button>
            <Button onClick={addDespesa} variant="destructive">
              Adicionar Despesa
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold">Resumo</h2>
          <p>Receitas: R$ {totalReceitas}</p>
          <p>Despesas: R$ {totalDespesas}</p>
          <p className="font-bold">Saldo: R$ {saldo}</p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold">Receitas</h2>
            {receitas.map((r, i) => (
              <p key={i}>
                {r.descricao} - R$ {r.valor}
              </p>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold">Despesas</h2>
            {despesas.map((d, i) => (
              <p key={i}>
                {d.descricao} - R$ {d.valor}
              </p>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
