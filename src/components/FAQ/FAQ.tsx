"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useFuseSearch } from "@/hooks/useFuzzySearch";
import { CheckCircle2Icon } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const faqItems = [
  {
    id: "envio",
    question: "Qual é a previsão de envio e entrega dos jogos?",
    searchableText: `A produção dos jogos está em andamento. A previsão atual é iniciar os envios no fim de janeiro. Assim que o seu jogo for postado, você receberá as informações de rastreio pelos nossos canais oficiais (E-mail e WhatsApp). Caso haja qualquer mudança nessa previsão, avisaremos com antecedência por esses mesmos canais.
    `,
    content: (
      <>
        <p>
          A produção dos jogos está em andamento. A previsão atual é{" "}
          <strong>iniciar os envios no fim de janeiro</strong>.
        </p>
        <p>
          Assim que o seu jogo for postado, você receberá as informações de
          rastreio pelos nossos canais oficiais (E-mail e WhatsApp). Caso haja
          qualquer mudança nessa previsão, avisaremos com antecedência por esses
          mesmos canais.
        </p>
      </>
    ),
    tags: ["envio", "entrega", "prazo", "rastreio", "frete"],
  },
  {
    id: "defesa",
    question:
      'A cura da Postura de Defesa funciona contra ataques que "não podem ser bloqueados"?',
    searchableText: `Sim! Ao assumir a Postura de Defesa, você sempre cura 1 de Vida no início do seu turno. Porém, se o oponente usar uma magia que diz "seu ataque não pode ser bloqueado", o dano dele ainda acontece — a defesa não impede esse ataque. Vale lembrar: se você for eliminado antes do seu turno chegar, a cura de Vida não vai te salvar.`,
    content: (
      <>
        <p>
          Sim! Ao assumir a Postura de Defesa, você <strong>sempre</strong> cura
          1 de Vida no início do seu turno.
        </p>
        <p>
          Magia que dizem "seu ataque não pode ser bloqueado" apenas garantem
          que o dano do ataque ignore a defesa - e o ganho de Nível de Ameaça
          pelo atacante.
        </p>
        <p>
          E vale lembrar: se você for eliminado antes do seu turno chegar, a
          cura de Vida não vai te salvar.
        </p>
      </>
    ),
  },
];

export function FAQ() {
  const [query, setQuery] = useState("");

  const { results: filteredItems } = useFuseSearch({
    items: faqItems,
    query,
    keys: ["question", "searchableText", "tags"],
  });

  return (
    <section className="w-full p-6">
      <div className="w-full mb-4 space-y-2">
        <Label
          htmlFor="faq-search"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Buscar nas dúvidas frequentes
        </Label>

        <Input
          id="faq-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ex.: ataque que não pode ser bloqueado..."
          className="text-sm"
        />

        {/* {isSearching && (
            <p className="text-xs text-zinc-400">Buscando...</p>
          )}

          {query && !isSearching && filteredItems.length === 0 && (
            <p className="text-xs text-zinc-500">
              Nenhuma dúvida encontrada com esse termo.
            </p>
          )} */}
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        {filteredItems.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Alert className="mt-4">
        <CheckCircle2Icon />
        <AlertDescription>
          Este FAQ é um documento vivo - conforme novas dúvidas surgirem, vamos
          atualizar esta página para deixar as regras claras para todo mundo!
        </AlertDescription>
      </Alert>
    </section>
  );
}
