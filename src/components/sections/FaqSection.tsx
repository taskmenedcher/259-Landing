import { HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FAQ } from "@/data/siteData";

export default function FaqSection() {
  return (
    <section id="faq" className="bg-card py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            FAQ
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Частые вопросы и ответы
          </h2>
        </div>

        <Card className="mx-auto mt-10 max-w-3xl shadow-float">
          <CardContent className="pt-2">
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map((item, i) => (
                <AccordionItem key={item.question} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold hover:text-primary hover:no-underline">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 shrink-0 text-primary" />
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-8 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
