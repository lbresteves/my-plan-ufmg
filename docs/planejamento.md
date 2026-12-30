# Planejamento do my-plan

App pessoal para planejar o curso de Engenharia de Sistemas da UFMG: ver o que já
foi feito, o que falta, o que cada matéria exige e montar os próximos semestres.

- **Situação:** primeira versão implementada. Como rodar: `README.md`.
- **Última atualização:** 30/12/2026

Marcação usada aqui: **[decidido]** foi pedido ou confirmado; **[proposta]** é
sugestão ainda não confirmada.

## 1. Princípios

- **[decidido]** Uso pessoal, sem login. Uso principal no computador.
- **[decidido]** Aplicação web simples.
- **[decidido]** Tudo personalizável. Nada do curso ou do plano fixo no código:
  o app é o motor, e curso, matérias, trilhas, cores e notas são dados editáveis.
- **[decidido]** Exportar e importar os dados por arquivo.
- **[proposta]** O app avisa sobre problemas, mas não impede a mudança.
- **[proposta]** Dado desconhecido aparece como "confira no SIGA", nunca como "não tem".

## 2. Telas

### Meu plano

**Duas abas [decidido]**

- **Meu plano:** o que a pessoa fez e pretende fazer.
- **Grade ideal:** o que a regulamentação sugere para quem segue em dia. São 300 h por
  semestre, com as horas de optativas reservadas por grupo. Só leitura. O que
  já foi feito ou dispensado fica no mesmo verde.

Cada aba tem duas visões dos mesmos dados, Mapa e Lista.

**Mapa [decidido]**

- Um semestre por linha, com o atual marcado como "agora".
- Um card por matéria e setas para os pré-requisitos.
- **[decidido]** Só as matérias planejadas são arrastáveis entre semestres, também na
  Lista. As já feitas
  não saem do lugar. As setas acompanham.
- **[proposta]** Ao arrastar, sinaliza os semestres que quebram um pré-requisito.
- **[decidido]** Clicar seleciona o card e destaca o que a matéria exige e libera. A
  seleção só sai clicando fora. Uma barra embaixo abre os detalhes e as notas.
- **[proposta]** O card mostra código e nome.
- **[decidido]** O card de cada optativa mostra a qual grupo ela pertence (Gestão,
  Humanidades, Liderança etc.). Vale também para a Lista e os detalhes.

**Lista [decidido]**

- Cards por semestre, com **X** para tirar e opção de adicionar.
- **[proposta]** Mais detalhes no card: nome, código, carga, tipo e nota.
- **[proposta]** Tirar do plano não apaga a matéria do catálogo e pode ser desfeito.

**Integralização por linha [decidido]**

- Embaixo de cada semestre: "Aqui você tinha X% do curso integralizado".
- **[proposta]** Nos semestres futuros: "Aqui você terá X%".

### Montar horário [decidido]

- Catálogo das turmas ofertadas no semestre, com busca e filtros, e um painel de
  segunda a sábado.
- Arrastar (ou clicar) põe a turma nos horários dela. O que bate fica **vermelho**.
- **[decidido]** Filtro por dia da semana, também na janela de adicionar do plano.
- **[proposta]** "Todas" esconde as matérias já feitas e avisa se falta pré-requisito.
- **[proposta]** Outra turma da mesma matéria entra no lugar da anterior.
- **[proposta]** Turma sem horário fixo entra na lista de escolhidas, fora do painel.
- **[proposta]** Mostra a carga total, o que falta escolher e quando as vagas são só
  para outro curso.

### Detalhes da matéria

- **[decidido]** O que ela exige.
- **[proposta]** O que ela libera, carga, grupo, ementa, trilhas em que aparece e
  histórico de tentativas.

### Progresso

- **[decidido]** Porcentagem do curso.
- **[proposta]** Concluído e concluído + planejado, no total e por grupo.

### Configurações [proposta]

Edição de curso, grupos, matérias, trilhas, faixas de nota e cores. Também é onde
ficam exportar e importar.

## 3. Regras de negócio

### Situação e tentativas

- **[decidido]** Guardar notas e reprovações.
- **[proposta]** Situações: aprovada, cursando, planejada, reprovada, dispensada e
  trancada.
- **[proposta]** Dispensada soma horas e cumpre pré-requisito, mas pode não ter nota.
  Trancada não faz nenhum dos dois.
- **[proposta]** Cada tentativa é um registro próprio, com semestre, nota e situação.
  A reprovação fica no semestre em que aconteceu, e a nova tentativa vira outro card.

### Pré-requisitos [proposta]

- Precisam estar **aprovados ou planejados em um semestre anterior**. No mesmo
  semestre não vale.
- Reprovação não cumpre pré-requisito.

### Porcentagem do curso [proposta]

- Conta por **horas**, não por número de matérias.
- Reprovação não soma horas. Matéria aprovada conta uma vez só.
- Optativas específicas, AACC e Núcleo Avançado também têm um teto conjunto (555 h).
- O que passa do máximo de um grupo não conta e aparece como **excedente**, como no
  SIGA.

### Equivalências e média

- Matéria de um currículo anterior pode gerar a dispensa de outra. A coluna
  `equivale_a` guarda essa ligação, e a tela mostra **um card só**, com a nota da
  matéria cursada. **[proposta]**
- Matéria extracurricular aparece, mas não conta horas nem média.
- Média do semestre (NSG): média das notas ponderada pelas horas. Entram as
  reprovadas; ficam de fora trancadas, dispensadas e extracurriculares. Conferido com
  o SIGA.
- Atividades complementares são aprovadas **sem nota**.

### Horas extras

- **[decidido]** Voluntariado, relacionamento interpessoal e outras horas extras
  entram no plano.
- **[proposta]** Cadastro com nome, horas, grupo e semestre opcional.

### Trilhas

O curso tem muitas optativas e permite vários focos.

- **[decidido]** Acompanhar caminhos diferentes, como Computação, Aeroespacial e
  Ambiental.
- **[proposta]** A trilha destaca as optativas dela, sem esconder as outras.
- **[proposta]** Criar trilhas próprias e comparar quanto o que já foi feito conta
  em cada uma.

### Verificação do plano [proposta]

Aponta obrigatória faltando, pré-requisito fora de ordem, carga do semestre fora do
limite e grupo incompleto.

## 4. Visual

- **[decidido]** Visual parecido com o do [Planejei](https://github.com/luiisprotasio/planejei).
- Referência: vermelho `#C8102E`, preto `#141414`, branco, cantos arredondados,
  fonte Ubuntu Sans, temas claro e escuro.
- **[proposta]** Logo própria no mesmo clima, com outro nome e outro desenho. O
  código do Planejei é MIT, mas nome, logo e mascote têm direitos reservados.

As cores abaixo são só ponto de partida e serão editáveis.

| Tipo (faixa lateral do card) | Cor |
|---|---|
| Obrigatória | Vermelho |
| Optativa | Azul |
| Horas extras | Amarelo |
| Humanidades / Núcleo Geral | Roxo **[proposta]** |

| Resultado (fundo do card) | Cor |
|---|---|
| Nota 80 ou mais | Verde claro |
| Aprovada abaixo de 80 | Verde mais escuro |
| Reprovada | Laranja, para não confundir com obrigatória **[proposta]** |
| Planejada | Neutro **[proposta]** |

## 5. Dados

### O que é editável [decidido em geral; lista proposta]

| O quê | Exemplos |
|---|---|
| Curso | Nome, horas totais, semestres, limite de horas por semestre |
| Grupos | Nome, horas mínimas e máximas |
| Matérias | Código, nome, horas, grupo, pré-requisitos, ementa |
| Trilhas | Nome e matérias |
| Notas | Nota mínima e faixas |
| Cores | Por tipo e por faixa de nota |
| Plano | Semestres, tentativas, notas e horas extras |

### Arquivos de dados iniciais

CSV com `;`, para abrir direto no Excel em português.

| Arquivo | Conteúdo |
|---|---|
| `dados/curso/curso.json` | Horas totais, limites por semestre, nota mínima |
| `dados/curso/grupos.csv` | Grupos, com horas mínimas e máximas |
| `dados/curso/materias.csv` | Matérias, grupo, pré-requisitos e extensão |
| `dados/curso/grade-ideal.csv` | Horas de optativas por período na grade ideal |
| `dados/curso/trilhas.csv` | Trilhas e suas matérias |
| `dados/pessoal/ofertas.csv` | Turmas ofertadas: horários, vagas e cursos |
| `dados/pessoal/materias.csv` | Matérias que só existem no histórico da pessoa (opcional) |
| `dados/pessoal/registros.csv` | Uma linha por tentativa: semestre, situação, nota e equivalência |

- `?` quer dizer desconhecido; `nenhum` quer dizer que não há.
- `materias.csv` traz todas as 263 matérias do relatório oficial.
  Os nomes das optativas seguem o SIGA, às vezes sem acento.
- `dados/pessoal/`, `docs/pdfs/` e `docs/wireframes.html` têm dados pessoais e estão no
  `.gitignore`.

### Salvar, exportar e importar [proposta]

- Salva sozinho no navegador a cada mudança.
- **JSON:** backup completo, para trocar de computador.
- **CSV:** lista de matérias com semestre, nota e situação, para abrir em planilha
  e cadastrar várias matérias de uma vez.
- Dá para exportar só o currículo, sem as notas.
- Antes de importar, mostra o que muda e pede confirmação. Arquivo com erro não
  altera nada, e a importação pode ser desfeita.
- **[decidido]** Planilha modelo para baixar e preencher: traz todas as matérias do
  curso, e as linhas deixadas em branco são ignoradas.
- O arquivo guarda a versão do formato.
- O app lembra de fazer backup, porque limpar o navegador apaga o plano.

## 6. O curso: Engenharia de Sistemas, currículo de 2024

Dados iniciais do app, não regras do código. Confirmado no SIGA: versão `N-20242`,
**percurso padrão** (`R-01`, Bacharelado/Núcleo Avançado/Núcleo Geral). Prazo máximo
de 18 semestres.

As optativas vieram do relatório do percurso `R-02` (alternativo). Todas as que estão
no plano têm o mesmo grupo e a mesma carga nos dois percursos.

### Carga horária: 3600 h em 12 semestres

| Grupo | Padrão | Alternativo |
|---|---|---|
| Obrigatórias, com TCC I e II | 2460 | 2460 |
| Estágio obrigatório | 165 | 165 |
| Gestão, Empreendedorismo e Inovação | 120 | 120 |
| Fundamentos das Humanidades (Núcleo Geral) | 120 | 120 |
| Comunicação, Linguagens e Narrativas | 60 | 60 |
| Liderança e Relacionamento Interpessoal | 60 | 60 |
| Responsabilidade Social (inclui voluntariado) | 60 | 60 |
| Optativas para completar | 555 | 255 |
| Núcleo Complementar | 0 | 300 |
| **Total** | **3600** | **3600** |

- Dentro das "optativas para completar" cabem até 180 h de atividades
  complementares (AACC) e até 180 h de Núcleo Avançado (pós). As duas são opcionais
  e, somadas, ficam em 180 h, porque as optativas específicas têm mínimo de 375 h.
- Cada código de AACC só pode ser aproveitado uma vez.
- O Núcleo Complementar é uma Formação Transversal ou uma Formação Complementar
  Aberta, montada com um professor e aprovada pelo colegiado. Não aceita matérias
  do Núcleo Específico do curso.
- Núcleo Avançado: exige 60% das obrigatórias concluídas, salvo exceção do colegiado.
- Carga por semestre: 180 a 420 h, ou até 480 h com o estágio (1 crédito = 15 h).
- Extensão: mínimo de 360 h. **Não é um grupo à parte**, e sim uma marca em
  matérias de outros grupos. As obrigatórias já somam 330 h, e Responsabilidade
  Social soma mais 60 h.

### Obrigatórias e pré-requisitos

Transcrito da Figura 4 do projeto pedagógico e **conferido com o relatório oficial do
SIGA**: horas e pré-requisitos iguais. A soma confere com as 2460 h, sem o
estágio. "—" quer dizer que a figura não mostra seta.

| Período | Código | Matéria | Horas | Pré-requisitos |
|---|---|---|---|---|
| 1 | DCC203 | Programação e Desenvolvimento de Software I | 60 | — |
| 1 | MAT001 | Cálculo Diferencial e Integral I | 90 | — |
| 1 | MAT038 | Geometria Analítica e Álgebra Linear | 60 | — |
| 1 | QUI628 | Química Geral | 60 | — |
| 1 | ELE630 | Introdução à Engenharia de Sistemas | 30 | — |
| 2 | DCC204 | Programação e Desenvolvimento de Software II | 60 | DCC203 |
| 2 | FIS065 | Fundamentos de Mecânica | 60 | — |
| 2 | MAT039 | Cálculo Diferencial e Integral II | 60 | MAT001, MAT038 |
| 2 | ELT124 | Sistemas Digitais | 60 | — |
| 2 | DCC217 | Matemática Discreta para Engenharia | 60 | — |
| 3 | DCC205 | Estruturas de Dados | 60 | DCC204 |
| 3 | FIS069 | Fundamentos de Eletromagnetismo | 60 | FIS065, MAT039 |
| 3 | EST773 | Fundamentos de Estatística e Ciência dos Dados | 60 | MAT001 |
| 3 | MAT040 | Equações Diferenciais C | 60 | MAT039 |
| 3 | ELE064 | Análise de Circuitos Elétricos I | 30 | MAT001 |
| 3 | ELT029 | Laboratório de Sistemas Digitais | 30 | ELT124 |
| 4 | ELE631 | Análise, Projeto e Programação Orientados a Objetos | 60 | DCC204 |
| 4 | FIS086 | Fundamentos de Oscilações, Ondas e Óptica | 60 | FIS069 |
| 4 | MAT002 | Cálculo Diferencial e Integral III | 60 | MAT039 |
| 4 | ELE065 | Análise de Circuitos Elétricos II | 30 | ELE064, MAT040 |
| 4 | ELE632 | Processos e Métodos em Engenharia de Sistemas | 60 | — |
| 4 | ESA019 | Ciências do Ambiente | 30 | — |
| 5 | EEE048 | Fundamentos de Inteligência Artificial | 60 | — |
| 5 | ELT136 | Fundamentos de Sistemas Dinâmicos e Controle | 60 | MAT040 |
| 5 | ELE082 | Pesquisa Operacional | 60 | MAT040 |
| 5 | ELE028 | Laboratório de Circuitos Elétricos I | 30 | ELE064, FIS069 |
| 5 | EMT122 | Introdução à Ciência dos Materiais | 30 | — |
| 6 | DCC011 | Introdução a Banco de Dados | 60 | DCC204 |
| 6 | FIS152 | Fundamentos de Mecânica dos Fluidos e Termodinâmica | 30 | MAT001, FIS065 |
| 6 | ELT084 | Dispositivos e Circuitos Eletrônicos Básicos | 60 | ELE065 |
| 6 | ELT123 | Arquitetura e Organização de Computadores | 60 | ELT124 |
| 6 | ELE077 | Otimização Não Linear | 30 | MAT040 |
| 7 | ELE633 | Laboratório de Sistemas I | 60 | ELE631 |
| 7 | EEE049 | Aprendizado de Máquina | 60 | — |
| 7 | EEE050 | Modelagem e Simulação Multifísica | 60 | FIS152, FIS069, MAT040 |
| 7 | ELT080 | Laboratório de Circuitos Eletrônicos e Projetos | 30 | ELT084 |
| 7 | ELE088 | Teoria da Decisão | 30 | — |
| 7 | EEE046 | Sistemas a Eventos Discretos | 60 | ELT124 |
| 8 | DCC218 | Introdução a Sistemas Computacionais | 60 | DCC204 |
| 8 | ELE634 | Laboratório de Sistemas II | 60 | ELE633 |
| 8 | EEE017 | Confiabilidade de Sistemas | 60 | EST773 |
| 9 | EEE051 | Laboratório de Gerenciamento de Sistemas | 60 | — |
| 9 | ELE635 | Laboratório de Sistemas III | 60 | ELE634, ELT123, EEE046, ELT080, ELT029 |
| 10 | EEE052 | Trabalho de Conclusão de Curso I | 90 | — |
| 11 | EEE053 | Trabalho de Conclusão de Curso II | 90 | EEE052 |
| 12 | EEE054 | Estágio Supervisionado em Engenharia de Sistemas | 165 | — |

Pontos a conferir:

- `ELE637` (Pensamento Sistêmico em Engenharia, 30 h, 5º período) foi pensada como
  obrigatória, mas consta como **optativa** por falta de docente.
- O projeto pedagógico troca códigos na tabela de extensão: Atuação Coletiva **de
  Extensão** III e IV são `ENG283` e `ENG284` no SIGA, não `ENG281` e `ENG282`.

### Trilhas citadas no documento

Aeroespaciais, Automação e Controle, Computação, Embarcados, Energia Elétrica,
Sistemas de Informação, Inteligência Artificial, Otimização, Estatística, Ciência
dos Dados e Robóticos. Ambiental não está entre os exemplos.

**As matérias de cada trilha estão no Apêndice 7, que não veio no PDF público.**

## 7. Tecnologia [decidido]

React, TypeScript, Vite, Tailwind, Base UI e Zustand, em arquitetura
vertical. Um projeto só, sem testes e sem
servidor. React Query e React Form ficaram de fora por não haver servidor.

```
src/
├── _app/       rotas e layout
├── features/   Course (dados e regras), Plan, Schedule, Progress, Settings
└── shared/     componentes base, estilos e utilitários
```

## 8. O que falta

- [ ] Nome do app (por enquanto, `my-plan`)
- [ ] Matérias de cada trilha. A de Computação está com todas as optativas do DCC, só
      como ponto de partida
- [ ] Tema escuro
- [ ] Confirmar os itens marcados como **[proposta]**
