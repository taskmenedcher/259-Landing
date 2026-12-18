import { MapPin, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { SITE } from "@/data/siteData";

export default function CoverageSection() {
  return (
    <section id="coverage" className="bg-deep py-16 text-deep-foreground sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 border border-primary/30 bg-primary/15 text-primary">
            География
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Приедем в любой район
          </h2>
          <p className="mt-3 text-sm text-deep-foreground/70">
            Выезжаем по Москве и области до 40 км от МКАД. Выезд за пределы МКАД — 25 ₽/км.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {SITE.districts.map((district) => (
            <HoverCard key={district}>
              <HoverCardTrigger asChild>
                <Badge
                  variant="secondary"
                  className="cursor-default gap-1.5 bg-deep-foreground/10 px-3.5 py-2 text-sm text-deep-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {district}
                </Badge>
              </HoverCardTrigger>
              <HoverCardContent className="w-56">
                <div className="flex items-start gap-2">
                  <Truck className="mt-0.5 h-4 w-4 text-primary" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Мастера в этом районе приезжают в среднем за 1,5 часа.
                  </p>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>

        <Card className="mx-auto mt-10 max-w-lg border-deep-foreground/10 bg-deep-foreground/5 text-center">
          <CardContent className="pt-6">
            <p className="font-heading text-lg font-bold">За МКАД? Тоже работаем!</p>
            <p className="mt-1.5 text-sm text-deep-foreground/70">
              Уточните адрес у оператора — рассчитаем стоимость выезда за минуту.
            </p>
            <a
              href="#booking"
              className="mt-4 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Проверить мой адрес
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
