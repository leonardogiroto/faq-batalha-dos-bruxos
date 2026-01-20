"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useFuseSearch } from "@/hooks/useFuzzySearch";
import { CheckCircle2Icon, PinIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { faqItems, FAQItem } from "./faqItems";

export function FAQ() {
  const [query, setQuery] = useState("");

  const { results: filteredItems } = useFuseSearch({
    items: faqItems,
    query,
    keys: ["question", "searchableText", "tags"],
  });

  const isSearching = query.trim().length > 0;

  const sortedItems = useMemo(() => {
    // When searching, don't pin items - show search results in their natural order
    if (isSearching) {
      return filteredItems;
    }

    // When not searching, pin fixed items to the top
    const fixedItems: FAQItem[] = [];
    const regularItems: FAQItem[] = [];

    filteredItems.forEach((item) => {
      if (item.isFixed) {
        fixedItems.push(item);
      } else {
        regularItems.push(item);
      }
    });

    return [...fixedItems, ...regularItems];
  }, [filteredItems, isSearching]);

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

        {isSearching && sortedItems.length === 0 && (
          <p className="text-xs text-zinc-500">
            Nenhuma dúvida encontrada com esse termo.
          </p>
        )}
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        {sortedItems.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>
              <span className="flex items-center gap-2">
                {item.isFixed && !isSearching && (
                  <PinIcon className="h-4 w-4 text-purple-600 flex-shrink-0" />
                )}
                {item.question}
              </span>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4">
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
