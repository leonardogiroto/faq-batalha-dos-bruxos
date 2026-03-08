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
  {
    id: "ataque-independente-da-carta",
    question:
      "O ataque acontece se eu escolher a postura de ataque independente da carta?",
    searchableText: `Sim! O ataque é definido pela Postura, não pela carta. Ao assumir a Postura de Ataque, você escolhe um alvo para perder 1 de Vida. A carta de magia é um efeito adicional que pode complementar o ataque, mas o ataque em si acontece independentemente da carta baixada.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> O ataque é definido pela sua{" "}
          <strong>Postura</strong>, não pela carta.
        </p>
        <p>
          Ao assumir a Postura de Ataque, você escolhe um alvo para perder 1 de
          Vida. A carta de magia é um efeito adicional que pode complementar o
          ataque, mas o ataque em si acontece independentemente da carta baixada.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "modo-duelo-preparacao",
    question:
      'No Modo Duelo, na preparação diz "em vez de distribuir 3 magias". Mas se distribuem 2 magias pra cada jogador, não 3, né?',
    searchableText: `No modo padrão, cada bruxo começa com 3 cartas no total: 2 Pergaminhos de Magia distribuídos do baralho + 1 Magia Única do Personagem. Quando o Modo Duelo diz "em vez de distribuir 3 magias", está se referindo a essas 3 cartas iniciais. No Duelo, ao invés de distribuir diretamente, você revela 4 cartas na mesa e os jogadores escolhem alternadamente até cada um ter 4 cartas em mãos (3 pergaminhos + 1 magia única de personagem).`,
    content: (
      <>
        <p>
          No modo padrão, cada bruxo começa com{" "}
          <strong>3 cartas no total</strong>: 2 Pergaminhos de Magia
          distribuídos do baralho + 1 Magia Única do Personagem.
        </p>
        <p>
          Quando o Modo Duelo diz "em vez de distribuir 3 magias", está se
          referindo a essas 3 cartas iniciais. No Duelo, ao invés de distribuir
          diretamente, você revela 4 cartas na mesa e os jogadores escolhem
          alternadamente até cada um ter 4 cartas em mãos (3 pergaminhos + 1
          magia única de personagem).
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "dois-jogadores-modo-duelo",
    question:
      "Para partidas com apenas 2 jogadores, podemos jogar normalmente ou obrigatoriamente temos que seguir o Modo Duelo?",
    searchableText: `O modo padrão do jogo funciona para 2 jogadores, mas o Modo Duelo é o recomendado. Vocês podem escolher jogar no modo padrão normalmente, porém o Modo Duelo foi pensado para ser mais estratégico e equilibrado para 2 jogadores.`,
    content: (
      <>
        <p>
          O modo padrão do jogo <strong>funciona</strong> para 2 jogadores, mas
          o Modo Duelo é o <strong>recomendado</strong>.
        </p>
        <p>
          Vocês podem escolher jogar no modo padrão normalmente, porém o Modo
          Duelo foi pensado para ser mais estratégico e equilibrado para 2
          jogadores.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "obrigado-baixar-carta",
    question:
      "Todo turno somos obrigados a baixar 1 carta, seja para usar ou descartar?",
    searchableText: `Sim! Uma magia sempre deve ser baixada por cada bruxo toda rodada. Porém, você não é obrigado a revelar a carta. Na sua vez, você decide se revela ou não o Pergaminho de Magia. Se não revelar até o fim da rodada, ele é descartado e você pode optar por descartá-lo virado para baixo, sem ninguém ver qual era.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> Uma magia sempre deve ser baixada por cada bruxo
          toda rodada.
        </p>
        <p>
          Porém, você <strong>não é obrigado a revelar</strong> a carta. Na sua
          vez, você decide se revela ou não o Pergaminho de Magia. Se não
          revelar até o fim da rodada, ele é descartado — e você pode optar por
          descartá-lo virado para baixo, sem ninguém ver qual era.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "magia-defesa-sem-raio",
    question:
      "As magias de quem defendeu, se não tiverem o ⚡, não serão ativadas?",
    searchableText: `Não é bem assim! Quem se defendeu também pode revelar e ativar sua magia na sua vez. Existem inclusive magias que requerem defesa, como Enganação e Curupira. O que define se a magia é ativada é se você decide revelá-la na sua vez, não a sua postura. A postura apenas determina se você cumpre os requisitos da carta (Requer ataque ou Requer defesa).`,
    content: (
      <>
        <p>
          <strong>Não é bem assim!</strong> Quem se defendeu também pode revelar
          e ativar sua magia na sua vez.
        </p>
        <p>
          Existem inclusive magias que dizem "Requer defesa", como{" "}
          <i>Enganação</i> e <i>Curupira</i>. O que define se a magia é ativada
          é se você decide revelá-la na sua vez, não a sua postura. A postura
          apenas determina se você cumpre os <strong>requisitos</strong> da carta
          (Requer ataque ou Requer defesa).
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "magia-unica-descarte",
    question:
      "Depois que eu uso minha Magia Única de Personagem, ela é descartada?",
    searchableText: `Sim! A Magia Única de Personagem segue as mesmas regras de descarte das outras magias: ao fim da rodada, cartas baixadas são descartadas. E ela não pode ser recuperada com Segredos do Passado, que diz explicitamente "Não pode pegar Magia Única de Personagem". Use-a com sabedoria!`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> A Magia Única de Personagem segue as mesmas
          regras de descarte das outras magias: ao fim da rodada, cartas
          baixadas são descartadas.
        </p>
        <p>
          E ela <strong>não pode ser recuperada</strong> com{" "}
          <i>Segredos do Passado</i>, que diz explicitamente "Não pode pegar
          Magia Única de Personagem". Use-a com sabedoria!
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "empate-trilha-ameaca",
    question:
      "Quando duas pessoas chegam no final da Trilha de Ameaça no mesmo turno, quem vence?",
    searchableText: `Os ataques são realizados um por vez, seguindo a ordem do Token de Iniciativa (sentido horário). Então, se dois bruxos avançariam para o final da trilha na mesma rodada, o que resolver o ataque primeiro (mais perto do Token de Iniciativa na ordem) vence a partida antes do outro ter a chance de avançar.`,
    content: (
      <>
        <p>
          Os ataques são realizados <strong>um por vez</strong>, seguindo a
          ordem do Token de Iniciativa (sentido horário).
        </p>
        <p>
          Então, se dois bruxos avançariam para o final da trilha na mesma
          rodada, o que resolver o ataque <strong>primeiro</strong> (mais perto
          do Token de Iniciativa na ordem) vence a partida antes do outro ter a
          chance de avançar.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "opcao-nao-usar-pergaminho",
    question:
      "Tenho a opção de não usar nenhum pergaminho e só atacar/defender normal?",
    searchableText: `Não! Você é obrigado a baixar 1 carta de magia toda rodada. Porém, você não é obrigado a revelar essa carta. Se não quiser usar o efeito, basta não revelar a carta na sua vez e ela será descartada no fim da rodada, podendo ser descartada virada para baixo. O ataque ou defesa acontece normalmente pela postura escolhida, independentemente da carta.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> Você é obrigado a baixar 1 carta de magia toda
          rodada. Porém, você não é obrigado a <strong>revelar</strong> essa
          carta.
        </p>
        <p>
          Se não quiser usar o efeito, basta não revelar a carta na sua vez —
          ela será descartada no fim da rodada, podendo ser descartada virada
          para baixo. O ataque ou defesa acontece normalmente pela postura
          escolhida, independentemente da carta.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "magias-escolha-simultanea",
    question:
      "As magias eu escolho na ordem que formos jogando, ou todo mundo escolhe antes e só depois revela?",
    searchableText: `Todo mundo escolhe antes! Na fase de Preparar Magias, todos os bruxos escolhem simultaneamente 1 Pergaminho de Magia de sua mão e colocam virado para baixo à sua frente. Só depois que todos baixaram suas cartas é que começa a fase de Realizar Ataques, onde cada um revela (ou não) na sua vez, seguindo a ordem do Token de Iniciativa.`,
    content: (
      <>
        <p>
          <strong>Todo mundo escolhe antes!</strong> Na fase de Preparar Magias,
          todos os bruxos escolhem simultaneamente 1 Pergaminho de Magia de sua
          mão e colocam virado para baixo à sua frente.
        </p>
        <p>
          Só depois que todos baixaram suas cartas é que começa a fase de
          Realizar Ataques, onde cada um revela (ou não) na sua vez, seguindo a
          ordem do Token de Iniciativa.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "ultimo-sobrevivente-fim-trilha",
    question:
      "No modo Último Sobrevivente, ao chegar no final da trilha, a pessoa fica ali parada para sempre?",
    searchableText: `Não! No modo Último Sobrevivente, ao atingir o nível máximo da Trilha de Ameaça, o efeito acontece imediatamente: você cura 1 de Vida, todos os inimigos perdem 1 de Vida (imbloqueável), e você retorna para a casa inicial da Trilha de Ameaça. Você não fica parado no final — volta ao início e continua jogando normalmente.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> No modo Último Sobrevivente, ao atingir o nível
          máximo da Trilha de Ameaça, o efeito acontece imediatamente:
        </p>
        <p>
          Você cura 1 de Vida, todos os inimigos perdem 1 de Vida
          (imbloqueável), e você{" "}
          <strong>retorna para a casa inicial da Trilha de Ameaça</strong>. Você
          não fica parado no final — volta ao início e continua jogando
          normalmente.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "multiplas-cartas-relampago",
    question:
      "Se vários jogadores baixarem cartas com ⚡, todas viram ao mesmo tempo?",
    searchableText: `Sim! Todas as cartas com o ícone de raio (⚡) devem ser reveladas no começo da rodada, antes da vez de qualquer bruxo. Se mais de um jogador baixou uma carta de raio, todas são reveladas juntas nesse momento. Após resolver os efeitos das cartas de raio, segue-se a ordem normal do Token de Iniciativa para os ataques e defesas.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> Todas as cartas com o ícone de raio (⚡) devem
          ser reveladas no começo da rodada, antes da vez de qualquer bruxo.
        </p>
        <p>
          Se mais de um jogador baixou uma carta de raio, todas são reveladas
          juntas nesse momento. Após resolver os efeitos das cartas de raio,
          segue-se a ordem normal do Token de Iniciativa para os ataques e
          defesas.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "nao-obrigado-revelar-carta",
    question:
      "A gente não é obrigado a revelar a carta da magia? Podemos apenas descartar virada para baixo?",
    searchableText: `Correto! Na sua vez, você decide se revela ou não seu Pergaminho de Magia. Se a magia não for revelada até o fim da rodada, o Pergaminho de Magia é descartado. Você pode optar por descartá-lo virado para baixo, sem ninguém saber qual carta era. Isso pode ser estratégico para não dar informações aos oponentes!`,
    content: (
      <>
        <p>
          <strong>Correto!</strong> Na sua vez, você decide se revela ou não seu
          Pergaminho de Magia.
        </p>
        <p>
          Se a magia não for revelada até o fim da rodada, o Pergaminho de Magia
          é descartado. Você pode optar por descartá-lo{" "}
          <strong>virado para baixo</strong>, sem ninguém saber qual carta era.
          Isso pode ser estratégico para não dar informações aos oponentes!
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "como-baixar-carta-relampago",
    question:
      "Se eu jogar uma carta ⚡, eu jogo ela virada pra cima ou virada pra baixo como as outras?",
    searchableText: `Você baixa a carta de raio virada para baixo, como todas as outras, na fase de Preparar Magias. A diferença é que, na fase de Realizar Ataques, as cartas com ícone de raio devem ser reveladas no começo da rodada, antes da vez de qualquer bruxo. Então: baixa virada pra baixo junto com todo mundo, e revela antes de começar os turnos.`,
    content: (
      <>
        <p>
          Você baixa a carta de raio <strong>virada para baixo</strong>, como
          todas as outras, na fase de Preparar Magias.
        </p>
        <p>
          A diferença é que, na fase de Realizar Ataques, as cartas com ícone de
          raio (⚡) devem ser reveladas <strong>no começo da rodada</strong>,
          antes da vez de qualquer bruxo. Então: baixa virada pra baixo junto
          com todo mundo, e revela antes de começar os turnos.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "defesa-bloqueia-todos-ataques",
    question:
      "Num jogo de 3 ou mais bruxos, a defesa bloqueia todos os ataques?",
    searchableText: `Sim! A Postura de Defesa bloqueia todos os ataques direcionados a você, independentemente de quantos bruxos te atacaram. A exceção são magias que dizem "seu ataque não pode ser bloqueado" — nesses casos, o dano passa mesmo que você esteja em defesa. Mas a cura de 1 de Vida da defesa ainda acontece no seu turno.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> A Postura de Defesa bloqueia{" "}
          <strong>todos</strong> os ataques direcionados a você,
          independentemente de quantos bruxos te atacaram.
        </p>
        <p>
          A exceção são magias que dizem "seu ataque não pode ser bloqueado" —
          nesses casos, o dano passa mesmo que você esteja em defesa. Mas a cura
          de 1 de Vida da defesa ainda acontece no seu turno.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "magia-unica-pilha-descarte",
    question:
      "Quando jogo a carta única de personagem, ela vai pra pilha de descarte normal ou fica separada?",
    searchableText: `A Magia Única de Personagem vai para a pilha de descarte normal, como qualquer outra carta. Ela não volta para a sua mão. E não pode ser recuperada com Segredos do Passado (que diz "Não pode pegar Magia Única de Personagem") nem roubada com Trapaça (que diz "Não se aplica para magia de personagem").`,
    content: (
      <>
        <p>
          A Magia Única de Personagem vai para a{" "}
          <strong>pilha de descarte normal</strong>, como qualquer outra carta.
          Ela não volta para a sua mão.
        </p>
        <p>
          E não pode ser recuperada com <i>Segredos do Passado</i> (que diz "Não
          pode pegar Magia Única de Personagem") nem roubada com <i>Trapaça</i>{" "}
          (que diz "Não se aplica para magia de personagem").
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "inicio-trilha-ameaca",
    question:
      "Os bruxos começam na primeira bolinha do tabuleiro ou fora do tabuleiro?",
    searchableText: `Os bruxos começam no início da Trilha de Ameaça. Na preparação, as regras dizem: "Coloque no início da Trilha de Ameaça a peça de bruxo da cor de cada personagem usado na partida." Ou seja, na primeira casa (nível 0).`,
    content: (
      <>
        <p>
          Os bruxos começam <strong>no início da Trilha de Ameaça</strong>.
        </p>
        <p>
          Na preparação, as regras dizem: "Coloque no início da Trilha de Ameaça
          a peça de bruxo da cor de cada personagem usado na partida." Ou seja,
          na primeira casa (nível 0).
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "ta-pegando-fogo-empate",
    question:
      'No modo "Tá Pegando Fogo", se todos os bruxos restantes estão na mesma marca e o fogo chega, todos perdem ou todos ganham?',
    searchableText: `Todos perdem! As regras dizem: "Se todos os bruxos forem eliminados pelo fogo ao mesmo tempo ninguém ganha a partida." Então ninguém vence — a partida termina sem vencedor.`,
    content: (
      <>
        <p>
          <strong>Todos perdem!</strong> As regras dizem: "Se todos os bruxos
          forem eliminados pelo fogo ao mesmo tempo ninguém ganha a partida."
        </p>
        <p>
          Então ninguém vence — a partida termina sem vencedor.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "defesa-cura-por-ataque",
    question:
      "No modo Defesa, o jogador recupera 1 Vida pra cada ataque que sofrer ou só 1 independente do número de ataques?",
    searchableText: `A Postura de Defesa cura apenas 1 de Vida, independentemente de quantos ataques você recebeu. A cura acontece no início do seu turno. A defesa bloqueia todos os ataques recebidos (salvo magias que impeçam o bloqueio), mas a cura é fixa: sempre 1 de Vida.`,
    content: (
      <>
        <p>
          A Postura de Defesa cura apenas <strong>1 de Vida</strong>,
          independentemente de quantos ataques você recebeu.
        </p>
        <p>
          A cura acontece no início do seu turno. A defesa bloqueia todos os
          ataques recebidos (salvo magias que impeçam o bloqueio), mas a cura é
          fixa: sempre 1 de Vida.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "tokens-movem-quando",
    question:
      "Os tokens se movem na Trilha de Ameaça todos juntos no fim da rodada ou cada um na vez do jogador?",
    searchableText: `Cada bruxo avança na Trilha de Ameaça na sua própria vez, quando o seu ataque é bem-sucedido (conseguiu causar dano). Não é no fim da rodada. Isso é importante porque a ordem pode definir quem vence: se dois bruxos estão prestes a atingir o máximo da trilha, quem joga primeiro na ordem do Token de Iniciativa avança primeiro e pode ganhar antes do outro.`,
    content: (
      <>
        <p>
          Cada bruxo avança na Trilha de Ameaça{" "}
          <strong>na sua própria vez</strong>, quando o seu ataque é bem-sucedido
          (conseguiu causar dano). Não é no fim da rodada.
        </p>
        <p>
          Isso é importante porque a ordem pode definir quem vence: se dois
          bruxos estão prestes a atingir o máximo da trilha, quem joga primeiro
          na ordem do Token de Iniciativa avança primeiro e pode ganhar antes do
          outro.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "adaptabilidade-causa-dano",
    question: "A carta Adaptabilidade: se eu ataco, eu causo dano?",
    searchableText: `Depende de quando a carta é revelada! Se revelada antes da sua vez: conta como Postura de Defesa na sua vez, então você não causa dano com ataque, mas bloqueia ataques recebidos. Se revelada depois da sua vez (ou na sua vez): na sua vez conta a Postura de Ataque, então seu ataque acontece normalmente e causa dano. Depois, você muda para defesa e bloqueia ataques subsequentes.`,
    content: (
      <>
        <p>
          Depende de <strong>quando</strong> a carta é revelada!
        </p>
        <p>
          <strong>Se revelada antes da sua vez:</strong> conta como Postura de
          Defesa na sua vez, então você não causa dano com ataque, mas bloqueia
          ataques recebidos.
        </p>
        <p>
          <strong>Se revelada na sua vez ou depois:</strong> na sua vez conta a
          Postura de Ataque, então seu ataque acontece normalmente e causa dano.
          Depois, você muda para defesa e bloqueia ataques subsequentes.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "circulo-bloqueio-ultimo-jogador",
    question:
      "Círculo de Bloqueio: se eu sou o último a jogar, a carta fica inútil?",
    searchableText: `Não! A carta Círculo de Bloqueio pode ser ativada antes do seu turno. Isso significa que você pode revelá-la a qualquer momento, mesmo que ainda não seja a sua vez. Então mesmo sendo o último na ordem, você pode ativar o Círculo de Bloqueio antes, descartando a carta baixada pelo seu alvo e anulando o efeito dela.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> A carta <i>Círculo de Bloqueio</i> pode ser
          ativada antes do seu turno.
        </p>
        <p>
          Isso significa que você pode revelá-la a qualquer momento, mesmo que
          ainda não seja a sua vez. Então mesmo sendo o último na ordem, você
          pode ativar o <i>Círculo de Bloqueio</i> antes, descartando a carta
          baixada pelo seu alvo e anulando o efeito dela.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "contra-ataque-nivel-ameaca",
    question:
      "Contra-Ataque: se o atacante se defendeu do meu ataque mas eu causei dano pelo Contra-Ataque, ganho Nível de Ameaça?",
    searchableText: `Sim! A carta Contra-Ataque diz explicitamente que "Garante Nível de Ameaça na rodada (por causar dano no Contra-Ataque)." Então mesmo que seu ataque direto tenha sido bloqueado, o dano causado pelo Contra-Ataque conta para você avançar na Trilha de Ameaça.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> A carta <i>Contra-Ataque</i> garante Nível de Ameaça na rodada (por causar dano no Contra-Ataque).
        </p>
        <p>
          Então mesmo que seu ataque direto tenha sido bloqueado, o dano causado
          pelo Contra-Ataque conta para você avançar na Trilha de Ameaça.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "resiliencia-antes-do-turno",
    question:
      "Resiliência: fui atacado pelo jogador com a iniciativa e minha vida foi a 0. Eu morro sem poder ativá-la?",
    searchableText: `Não! A Resiliência diz "Pode ser ativada antes do seu turno." Isso significa que você pode revelá-la assim que perceber que será atacado, antes de qualquer dano ser aplicado. Você não precisa esperar o seu turno chegar. Ao ativá-la, você perde no máximo 1 de Vida e não pode morrer naquela rodada. E se já estiver com 1 de Vida, quem atacou não causa dano e não ganha Nível de Ameaça.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> A <i>Resiliência</i> pode ser ativada antes
          do seu turno.
        </p>
        <p>
          Isso significa que você pode revelá-la assim que perceber que será
          atacado, antes de qualquer dano ser aplicado. Ao ativá-la, você perde
          no máximo 1 de Vida e não pode morrer naquela rodada.
        </p>
        <p>
          E se já estiver com 1 de Vida, quem atacou não causa dano (e não ganha
          Nível de Ameaça).
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "segredos-passado-magia-propria",
    question:
      "Posso pegar a MINHA Magia Única de Personagem de volta com Segredos do Passado?",
    searchableText: `Não! A carta Segredos do Passado diz explicitamente "Não pode pegar Magia Única de Personagem." Essa restrição se aplica a todas as Magias Únicas de Personagem, incluindo a sua própria.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> A carta <i>Segredos do Passado</i> diz
          explicitamente "Não pode pegar Magia Única de Personagem."
        </p>
        <p>
          Essa restrição se aplica a <strong>todas</strong> as Magias Únicas de
          Personagem, incluindo a sua própria.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "corta-cura-decisoes",
    question: "Se o Corta Cura estiver em jogo, como funciona o Decisões?",
    searchableText: `A própria carta Decisões esclarece isso: "Se o Corta Cura tiver sido usado na rodada ainda é possível escolher a cura (que não terá efeito)." Ou seja, o alvo do Decisões ainda pode escolher entre perder 1 de Nível de Ameaça ou dar 2 de cura ao atacante, mas se escolher a cura, ela não acontece por causa do Corta Cura. Na prática, o alvo provavelmente vai preferir escolher a cura (sem efeito) a perder Nível de Ameaça.`,
    content: (
      <>
        <p>
          Se o Corta Cura tiver sido usado na rodada ainda é possível escolher a cura (que não
          terá efeito).
        </p>
        <p>
          Ou seja, o alvo ainda pode escolher entre perder 1 de Nível de Ameaça
          ou dar 2 de cura ao atacante — mas se escolher a cura, ela{" "}
          <strong>não acontece</strong> por causa do <i>Corta Cura</i>. Na
          prática, o alvo provavelmente vai preferir escolher a cura (sem
          efeito) a perder Nível de Ameaça.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "como-caos-funciona",
    question:
      'Como a carta Caos funciona? Posso receber minha própria carta de volta?',
    searchableText: `A carta Caos (⚡) é revelada no começo da rodada. Todas as cartas baixadas são embaralhadas e redistribuídas aleatoriamente entre os inimigos. Sim, é possível receber sua própria carta de volta, já que a redistribuição é aleatória. Quem receber a carta Caos após o embaralhamento não terá efeito de magia na rodada. Se duas cartas Caos forem baixadas, o efeito só acontece uma vez. A Caos redistribui inclusive Magias Únicas de Personagem.`,
    content: (
      <>
        <p>
          A carta <i>Caos</i> (⚡) é revelada no começo da rodada. Todas as
          cartas baixadas são embaralhadas e redistribuídas aleatoriamente entre
          os inimigos.{" "}
          <strong>Sim, é possível receber sua própria carta de volta</strong>,
          já que a redistribuição é aleatória.
        </p>
        <p>
          Quem receber a carta <i>Caos</i> após o embaralhamento não terá efeito
          de magia na rodada. Se duas cartas <i>Caos</i> forem baixadas, o
          efeito só acontece uma vez. E a <i>Caos</i> redistribui inclusive
          Magias Únicas de Personagem.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "diferenca-anular-amuleto",
    question: "Qual a diferença entre Anular e Amuleto da Sorte?",
    searchableText: `Na prática, o efeito é o mesmo! Ambas anulam o primeiro ataque que você receber na rodada, ambas podem ser ativadas antes do seu turno, e em ambas, magias com efeito de "seu ataque não pode ser bloqueado" não superam o efeito da carta. São essencialmente a mesma carta duplicada no baralho, dando mais chances de alguém conseguir esse efeito de proteção durante a partida.`,
    content: (
      <>
        <p>
          Na prática, <strong>o efeito é o mesmo!</strong> Ambas anulam o
          primeiro ataque que você receber na rodada, ambas podem ser ativadas
          antes do seu turno, e em ambas, magias com efeito de "seu ataque não
          pode ser bloqueado" não superam o efeito da carta.
        </p>
        <p>
          São essencialmente a mesma carta duplicada no baralho, dando mais
          chances de alguém conseguir esse efeito de proteção durante a partida.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "adaptabilidade-antes-do-turno",
    question:
      "Adaptabilidade é revelada antes das outras cartas, assim como Anular?",
    searchableText: `Sim! A carta Adaptabilidade diz "Pode ser ativada antes do seu turno." Assim como Anular, Amuleto da Sorte, Resiliência e outras cartas com essa indicação, ela pode ser revelada a qualquer momento, mesmo fora da sua vez. Se revelada antes da sua vez, a postura conta como defesa no seu turno.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> A carta <i>Adaptabilidade</i> pode ser
          ativada antes do seu turno.
        </p>
        <p>
          Assim como <i>Anular</i>, <i>Amuleto da Sorte</i>,{" "}
          <i>Resiliência</i> e outras cartas com essa indicação, ela pode ser
          revelada a qualquer momento, mesmo fora da sua vez. Se revelada antes
          da sua vez, a postura conta como defesa no seu turno.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "decisoes-alvo-morre",
    question:
      "Com a carta Decisões, se o alvo morreu com o ataque, o que acontece?",
    searchableText: `A carta Decisões diz: "O alvo dessa magia pode escolher o efeito dela mesmo que morra durante o ataque." Então, mesmo morrendo, o alvo escolhe entre perder 1 de Nível de Ameaça ou dar 2 de cura ao atacante. Se escolher a cura, o atacante cura 2 de Vida.`,
    content: (
      <>
        <p>
          O alvo dessa magia pode escolher o efeito dela <strong>mesmo que morra</strong> durante o ataque.
        </p>
        <p>
          Então, mesmo morrendo, o alvo escolhe entre perder 1 de Nível de
          Ameaça ou dar 2 de cura ao atacante. Se escolher a cura, o atacante
          cura 2 de Vida.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "corta-cura-defesa",
    question: "O Corta Cura impede cura inclusive de quem se defendeu?",
    searchableText: `Sim! O Corta Cura diz "Impede todos os inimigos de recuperarem Vida nesta rodada." A cura da Postura de Defesa ainda é uma recuperação de Vida, então ela é impedida pelo Corta Cura. Nenhum inimigo recupera Vida de nenhuma fonte naquela rodada.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> O <i>Corta Cura</i> diz "Impede todos os
          inimigos de recuperarem Vida nesta rodada."
        </p>
        <p>
          A cura da Postura de Defesa ainda é uma recuperação de Vida, então ela
          é impedida pelo <i>Corta Cura</i>. Nenhum inimigo recupera Vida de
          nenhuma fonte naquela rodada.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "trapaca-repoe-carta",
    question:
      "Na carta Trapaça, a pessoa que perdeu a carta repõe ou fica com uma a menos?",
    searchableText: `A pessoa repõe! A carta Trapaça diz: "O alvo deverá comprar 2 cartas no fim da rodada para repor a mão." Normalmente cada bruxo compra 1 carta no fim da rodada; o alvo da Trapaça compra 2 para compensar a carta perdida.`,
    content: (
      <>
        <p>
          <strong>A pessoa repõe!</strong> O alvo deverá comprar 2 cartas no fim da rodada para repor a mão.
        </p>
        <p>
          Normalmente cada bruxo compra 1 carta no fim da rodada; o alvo da{" "}
          <i>Trapaça</i> compra 2 para compensar a carta perdida.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "trapaca-carta-na-mesa",
    question:
      "Com a Trapaça, posso pegar a carta que o alvo baixou na mesa?",
    searchableText: `Não! A carta Trapaça diz: "As cartas baixadas não podem ser alvo, apenas as cartas em mãos." Então você só pode ver e pegar cartas que o alvo tem na mão, não a carta que ele já baixou virada para baixo na mesa.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> As cartas baixadas não podem ser alvo, apenas as cartas em mãos.
        </p>
        <p>
          Então você só pode ver e pegar cartas que o alvo tem{" "}
          <strong>na mão</strong>, não a carta que ele já baixou virada para
          baixo na mesa.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "cuca-sem-relampago",
    question:
      "A Cuca não deveria ter o efeito ⚡ para ser ativada antes das outras cartas?",
    searchableText: `Não! A Cuca funciona de forma diferente: ela é ativada na sua vez, não no começo da rodada. Isso é intencional — na sua vez, você pode olhar as cartas baixadas pelos inimigos (revelando sem ativar o efeito) e então escolher qual efeito copiar. Se ela fosse ⚡, seria revelada antes de qualquer carta, e não haveria cartas reveladas para copiar.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> A <i>Cuca</i> funciona de forma diferente: ela é
          ativada na sua vez, não no começo da rodada.
        </p>
        <p>
          Isso é intencional — na sua vez, você pode olhar todas as cartas baixadas
          pelos inimigos (se não tiverem sido reveladas ainda) e então escolher qual
          efeito copiar. Mas o efeito passa a valer a partir do seu turno!
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "contra-ataque-dano-pergaminho",
    question:
      "Com Contra-Ataque, nós dois sofremos dano pelo ataque. O dano do meu pergaminho também se aplica aos dois?",
    searchableText: `Não! O Contra-Ataque diz: "O primeiro bruxo a te atacar sofre o mesmo dano que você - antes de você." Ou seja, o atacante sofre o mesmo dano que causaria a você, e sofre antes. O pergaminho que você conjurou se aplica ao seu próprio ataque (contra o seu alvo), não ao dano refletido pelo Contra-Ataque. São efeitos separados.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> O atacante sofre o mesmo dano causado, e sofre ele
          antes.
        </p>
        <p>
          Se o pergaminho que você conjurou fortalece o seu ataque, no Contra-Ataque você vai receber o ataque fortalecido de volta!
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "enganacao-cura-defesa",
    question:
      "Quem jogou Enganação se cura com a Postura de Defesa antes de mudar para ataque?",
    searchableText: `Não! A carta Enganação diz explicitamente: "Se ativada, a pessoa não cura Vida pela Postura de Defesa. A Postura executada na rodada será a Postura de Ataque." Ou seja, ao revelar a Enganação, você troca sua postura para ataque e escolhe um alvo na hora — mas a cura da defesa não acontece. Você não se cura e depois muda; a troca anula a cura.`,
    content: (
      <>
        <p>
          <strong>Não!</strong> Quando a carta <i>Enganação</i> é
          ativada, a pessoa não cura Vida pela Postura de Defesa. A Postura
          executada na rodada será a Postura de Ataque.
        </p>
        <p>
          Ou seja, ao revelar a <i>Enganação</i>, você troca sua postura para
          ataque e escolhe um alvo na hora — mas a cura da defesa{" "}
          <strong>não acontece</strong>.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "luz-compartilhada-ataque",
    question:
      "Luz Compartilhada só recupera Vida ou apontar a varinha conta como ataque?",
    searchableText: `A Luz Compartilhada só recupera Vida — ela não é um ataque. O ataque vem da Postura, não da carta. Se você estiver em Postura de Ataque, seu ataque acontece normalmente (causando 1 de dano ao alvo) e o efeito da Luz Compartilhada também é aplicado (seus inimigos curam 1 de Vida, você cura 2). Se estiver em Postura de Defesa, apenas o efeito de cura da carta acontece, sem ataque nenhum.`,
    content: (
      <>
        <p>
          Se você estiver em Postura de Ataque, seu ataque acontece normalmente
          (causando 1 de dano ao alvo) e o efeito da <i>Luz Compartilhada</i>{" "}
          também é aplicado (seus inimigos curam 1 de Vida, você cura 2). Se
          estiver em Postura de Defesa, apenas o efeito de cura da carta
          acontece, sem ataque nenhum.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "morrer-antes-da-vez-cura",
    question:
      "Se eu perdi todas as vidas antes da minha vez, posso usar uma magia de cura para sobreviver?",
    searchableText: `Depende da carta! Se a sua magia diz "Pode ser ativada antes do seu turno" (como Resiliência), você pode revelá-la antes de morrer e se salvar. Mas magias de cura comuns, como Poção Restauradora, só podem ser ativadas na sua vez. Se você for eliminado antes do seu turno chegar, não terá a chance de usá-la. Por isso a ordem do Token de Iniciativa é tão importante!`,
    content: (
      <>
        <p>
          <strong>Depende da carta!</strong> A carta <strong>Barreira Mágica</strong>, você pode revelá-la
          antes de morrer e se salvar.
        </p>
        <p>
          Mas magias de cura comuns, como <i>Poção Restauradora</i> e <i>Luz Compartilhada</i>, só podem
          ser ativadas na sua vez. Se você for eliminado antes do seu turno
          chegar, não terá a chance de usá-la.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "vinganca-contra-tornado",
    question:
      "Se eu joguei Vingança e meu alvo jogou Tornado, como resolve?",
    searchableText: `O Tornado (⚡) é revelado no começo da rodada, antes de qualquer turno. Seu efeito obriga todos que atacaram o usuário do Tornado a escolher outro alvo. Então, quando chegar a sua vez, você deve redirecionar seu ataque para outro inimigo. A Vingança faz com que nenhum ataque ao seu alvo possa ser bloqueado — e o seu novo alvo (após o redirecionamento) passa a ser o alvo da Vingança. Se não houver outro alvo disponível, você não atacará ninguém naquela rodada.`,
    content: (
      <>
        <p>
          O <i>Tornado</i> (⚡) é revelado no começo da rodada e seu efeito obriga todos que atacaram o usuário do{" "}
          <i>Tornado</i> a escolher outro alvo.
        </p>
        <p>
          Então, você deve redirecionar seu ataque para
          outro inimigo. A <i>Vingança</i> faz com que nenhum ataque ao seu alvo
          possa ser bloqueado — e o seu{" "}
          <strong>novo alvo</strong> (após o redirecionamento) passa a ser o alvo
          da <i>Vingança</i>. Se não houver outro alvo disponível, você não
          atacará ninguém naquela rodada.
        </p>
      </>
    ),
    isFixed: false,
  },
  {
    id: "decisoes-dano-mais-efeito",
    question:
      "O alvo da carta Decisões, além de perder Vida com o ataque, também precisa escolher o efeito da carta?",
    searchableText: `Sim! O ataque causa dano normalmente (1 de Vida pela Postura de Ataque) e, além disso, o alvo precisa escolher entre perder 1 de Nível de Ameaça ou dar 2 de cura ao atacante. São efeitos separados: o dano do ataque e a escolha da carta. Mesmo que o alvo morra com o dano do ataque, ele ainda pode escolher o efeito da Decisões.`,
    content: (
      <>
        <p>
          <strong>Sim!</strong> O ataque causa dano normalmente (1 de Vida pela
          Postura de Ataque) e, <strong>além disso</strong>, o alvo precisa
          escolher entre perder 1 de Nível de Ameaça ou dar 2 de cura ao
          atacante.
        </p>
        <p>
          São efeitos separados: o dano do ataque e a escolha da carta. E mesmo
          que o alvo morra com o dano do ataque, ele ainda pode escolher o
          efeito da <i>Decisões</i>.
        </p>
      </>
    ),
    isFixed: false,
  },
];
