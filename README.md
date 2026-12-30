# my-plan

Planeje seu curso no navegador: mapa de matérias com pré-requisitos, horário da semana e
progresso. Vem com o currículo de Engenharia de Sistemas da UFMG (N-20242), e tudo pode ser
editado. Sem login: seus dados ficam só no seu navegador.

Projeto pessoal, sem ligação oficial com a UFMG. Confira sempre no SIGA.

## Rodar

```
pnpm install
pnpm dev
```

Abra http://localhost:5180. O endereço é fixo porque o plano fica salvo no navegador, por
endereço.

## Usar com os seus dados

1. Em Configurações > Dados, clique em **Baixar modelo**.
2. Preencha semestre, situação e nota do que você já fez ou quer planejar. O resto pode
   ficar em branco.
3. Salve como CSV e importe na mesma tela.

As turmas ofertadas não vêm no projeto, porque os mapas de oferta da UFMG são de uso
restrito. Para montar o horário, importe um CSV com estas colunas, separadas por `;`:

```
semestre;codigo;turma;tipo;vagas;horarios;cursos;assunto
2027/1;ABC123;TA;teorica;40;Seg 19:00-20:40, Qua 19:00-20:40;Engenharia de Sistemas;
```

`tipo` é `teorica`, `pratica` ou `teorico-pratica`.

## Dados

- `dados/curso/` tem o currículo. `dados/pessoal/` é opcional, para quem quer deixar o
  próprio histórico em arquivo (`registros.csv`, `ofertas.csv`).
- Na primeira vez, o app lê esses arquivos. Depois, vale o que está no navegador.
- Mudou um arquivo de `dados/`? Use Configurações > Dados > Recarregar arquivos iniciais.
  Isso troca o que foi mudado no app.
- Baixe um backup de vez em quando, na mesma tela.
- `dados/pessoal/` e `dist/` têm dados pessoais e ficam fora do git.

Regras e decisões: [docs/planejamento.md](docs/planejamento.md).
