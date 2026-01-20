import { ReactNode } from "react";

export interface FAQItem {
  id: string;
  question: string;
  searchableText: string;
  content: ReactNode;
  tags?: string[];
  isFixed?: boolean;
}

export const faqItems: FAQItem[] = [
  {
    id: "exemplo-de-rodada",
    question: "Exemplo de Rodada",
    searchableText: `Exemplo de batalha com 3 bruxos: Aline, Bruno e Carla. Aline está com o Token de Iniciativa. Assumir Posturas (simultâneo) Como Aline tem o Token, ela faz a contagem: "3, 2, 1... Xabláu!" - todos assumem a postura. Aline: ⚔️ Ataque em Bruno Bruno: 🛡️ Defesa Carla: ⚔️ Ataque em Aline Conjurar Magias (simultâneo) Aline, Bruno e Carla escolhem 1 pergaminho de magia em mãos e baixam virado para baixo. Aline baixa Sangue nos Olhos. Bruno baixa Poção Restauradora. Carla baixa Enxame de Abelhas (ícone de raio). Resolução (ordem pelo Token de Iniciativa) Antes de tudo, Carla revela a magia Enxame de Abelhas, pois o ícone de raio nela indica que deve ser revelada no início da rodada. Efeito: nenhum ataque poderá ser bloqueado. Vez da Aline Aline: atacou Bruno. Bruno estava em 🛡️ Defesa, mas pelo efeito do Enxame de Abelhas, o ataque de Aline acaba sendo bem-sucedido. Aline revela sua magia, Sangue nos Olhos → em vez de 1, o ataque dela causa 2 de dano. Bruno: ❤️ 6 → 4 Aline avança 1 na Trilha de Ameaça. Vez do Bruno Bruno estava em 🛡️ Defesa → cura 1 de Vida. Bruno revela Poção Restauradora → cura +1 de Vida. Bruno: ❤️ 4 → 6 Bruno não avança na Trilha de Ameaça. Vez da Carla: Carla atacou Aline → ataque bem-sucedido. Aline: ❤️ 6 → 5 Carla avança 1 na Trilha. Fim da rodada Token de Iniciativa é passado para Bruno (à esquerda de Aline). Todos compram 1 novo Pergaminho de Magia da pilha para repor as mãos. Saldo da primeira rodada: Aline: ❤️ 5 | 🔥 1 na Trilha de Ameaça Bruno: ❤️ 6 | 🔥 0 na Trilha de Ameaça Carla: ❤️ 6 | 🔥 1 na Trilha de Ameaça`,
    content: (
      <>
        <p>
          Exemplo de batalha com 3 bruxos:
          <br />
          Aline, Bruno e Carla.
        </p>
        <p>
        Aline está com o Token de Iniciativa.
        </p>
        <p>
          <u>Assumir Posturas</u> (simultâneo)
          <br />
          Como Aline tem o Token, ela faz a contagem:<br />
          "3, 2, 1... Xabláu!" - todos assumem a postura.
          <br /><br />
          Aline: ⚔️ Ataque em Bruno
          <br />
          Bruno: 🛡️ Defesa
          <br />Carla: ⚔️ Ataque em Aline
        </p>
        <p>
          <u>Conjurar Magias</u> (simultâneo)
          <br />
          Aline, Bruno e Carla escolhem 1 pergaminho de magia em mãos e baixam virado para baixo.
          <br /><br />
          Aline baixa <i>Sangue nos Olhos</i>.
          <br />
          Bruno baixa <i>Poção Restauradora</i>.
          <br />
          Carla baixa <i>Enxame de Abelhas</i> (ícone de raio).
        </p>
        <p>
          <u>Resolução</u> (ordem pelo Token de Iniciativa)
          <br />
          Antes de tudo, Carla revela a magia <i>Enxame de Abelhas</i>, pois o ícone de raio nela indica que deve ser revelada no início da rodada.
          <br /><br/>

          <i>Efeito: nenhum ataque poderá ser bloqueado.</i>
          <br /><br/>

          <u>Vez da Aline</u>
          <br />
          Aline: atacou Bruno.
          <br />
          Bruno estava em 🛡️ Defesa, mas pelo efeito do <i>Enxame de Abelhas</i>, o ataque de Aline acaba sendo bem-sucedido.
          <br />
          Aline revela sua magia, <i>Sangue nos Olhos</i> → em vez de 1, o ataque dela causa 2 de dano.
          <br /><br />
          Bruno: ❤️ 6 → 4<br />
          Aline avança 1 na Trilha de Ameaça.
        </p>
        <p>
          <u>Vez do Bruno</u>
          <br />
          Bruno estava em 🛡️ Defesa → cura 1 de Vida.
          <br />
          Bruno revela <i>Poção Restauradora</i> → cura +1 de Vida.
          <br /><br />
          Bruno: ❤️ 4 → 6<br />
          Bruno não avança na Trilha de Ameaça.
        </p>
        <p>
          <u>Vez da Carla:</u>
          <br /> 
          Carla atacou Aline → ataque bem-sucedido.
          <br /><br />
          Aline: ❤️ 6 → 5
          <br />
          Carla avança 1 na Trilha.
        </p>
        <p>
          <u>Fim da rodada</u>
          <br />
          Token de Iniciativa é passado para Bruno (à esquerda de Aline).
          <br />
          Todos compram 1 novo Pergaminho de Magia da pilha para repor as mãos.
          <br /><br />
          <u>Saldo da primeira rodada:</u>
          <br />
          Aline: &nbsp;&nbsp;❤️ 5 &nbsp;|&nbsp; 🔥 1 na Trilha de Ameaça<br />
          Bruno: ❤️ 6 &nbsp;|&nbsp; 🔥 0 na Trilha de Ameaça<br />
          Carla: &nbsp;&nbsp;❤️ 6 &nbsp;|&nbsp; 🔥 1 na Trilha de Ameaça<br />
        </p>
      </>
    ),
    tags: [],
    isFixed: true,
  },
  {
    id: "nao-pode-morrer",
    question:
      'Atacar bruxo sob o efeito de "não pode morrer" vai me dar Nível de Ameaça?',
    searchableText: `Se o bruxo alvo tiver mais do que 1 de Vida, sim! Caso contrário, não! Fazer um inimigo chegar a 0 de Vida faz com que ele morra; em um cenário em que ele não pode morrer, esse dano não pode ser causado e portanto não vai te dar Nível de Ameaça.`,
    content: (
      <>
        <p>
          Se o bruxo alvo tiver mais do que 1 de Vida, sim!{' '}
          <strong>Caso contrário, não</strong>!
        </p>
        <p>
          Fazer um inimigo chegar a 0 de Vida faz com que ele morra; em um
          cenário em que ele não pode morrer, esse dano não pode ser causado e
          portanto não vai te dar Nível de Ameaça.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "cura-postura-defesa",
    question:
      'A cura da Postura de Defesa funciona contra ataques que "não podem ser bloqueados"?',
    searchableText: `Sim! Ao assumir a Postura de Defesa, você sempre cura 1 de Vida no início do seu turno. Porém, se o oponente usar uma magia que diz "seu ataque não pode ser bloqueado", o dano dele ainda acontece — a defesa não impede esse ataque. Vale lembrar: se você for eliminado antes do seu turno chegar, a cura de Vida não vai te salvar.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> Ao assumir a Postura de Defesa, você{" "}
          <strong>sempre</strong> cura 1 de Vida no início do seu turno.
        </p>
        <p>
          Magias que dizem "seu ataque não pode ser bloqueado" apenas garantem
          que o dano do ataque ignore a defesa - e o ganho de Nível de Ameaça
          pelo atacante.
        </p>
        <p>
          E vale lembrar: se você for eliminado antes do seu turno chegar, a
          cura de Vida não vai te salvar.
        </p>
      </>
    ),
    isFixed: false,
  },
];
