import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BEFORE_AFTER } from "@/data/siteData";

function BeforeAfterCard({ item }: { item: (typeof BEFORE_AFTER)[number] }) {
  const [mode, setMode] = useState<"before" | "after">("after");
  const isBefore = mode === "before";

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-float">
      <div className="relative">
        <img
          src={isBefore ? item.before : item.after}
          alt={`${item.title} — ${isBefore ? "до" : "после"}`}
          className="aspect-[4/3] w-full object-cover transition-all duration-500"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-deep/70 to-transparent p-4">
          <Tabs value={mode} onValueChange={(v) => setMode(v as "before" | "after")}>
            <TabsList className="bg-card/90 backdrop-blur">
              <TabsTrigger value="before">До</TabsTrigger>
              <TabsTrigger value="after">После</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <Badge
          className={`absolute left-3 top-3 ${
            isBefore ? "bg-destructive" : "bg-success"
          }`}
        >
          {isBefore ? "До чистки" : "После чистки"}
        </Badge>
      </div>
      <CardContent className="pt-4">
        <h3 className="font-heading text-base font-bold">{item.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{item.result}</p>
      </CardContent>
    </Card>
  );
}

export default function BeforeAfterSection() {
  return (
    <section id="before-after" className="bg-card py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Результаты
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            До и после нашей работы
          </h2>
          <p className="mt-3 text-muted-foreground">
            Переключайте режим на каждой карточке, чтобы увидеть разницу.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BEFORE_AFTER.map((item) => (
            <BeforeAfterCard key={item.title} item={item} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="ghost" className="text-primary">
            <a href="#gallery">
              <ArrowLeftRight className="mr-2 h-4 w-4" />
              Смотреть все работы в галерее
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
