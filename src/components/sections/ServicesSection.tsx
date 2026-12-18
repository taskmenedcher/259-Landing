import { Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Check } from "lucide-react";
import { SERVICES } from "@/data/siteData";

function ServiceCard({ service }: { service: (typeof SERVICES)[number] }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
      <div className="relative overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <Badge className="absolute left-3 top-3 bg-primary/90">{service.price}</Badge>
        <Badge variant="secondary" className="absolute right-3 top-3 gap-1 bg-card/90">
          <Clock className="h-3 w-3" />
          {service.duration}
        </Badge>
      </div>
      <CardContent className="flex-1 pt-5">
        <h3 className="font-heading text-lg font-bold">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
        <ul className="mt-4 space-y-1.5">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              {f}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full group/btn">
          <a href="#booking">
            Выбрать время
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ServicesSection() {
  const highlighted = SERVICES.slice(0, 3);
  const rest = SERVICES.slice(3);

  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Наши услуги
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Чистим всё, что чистится
          </h2>
          <p className="mt-3 text-muted-foreground">
            Профессиональное оборудование и безопасные средства для любого текстиля в вашем доме
            и автомобиле.
          </p>
        </div>

        <Tabs defaultValue="popular" className="mt-10">
          <TabsList className="mx-auto grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="popular">Популярное</TabsTrigger>
            <TabsTrigger value="more">Другие услуги</TabsTrigger>
          </TabsList>

          <TabsContent value="popular" className="mt-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlighted.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="more" className="mt-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Нужна консультация?{" "}
          <HoverCard>
            <HoverCardTrigger asChild>
              <a href="#contacts" className="font-semibold text-primary underline-offset-4 hover:underline">
                Свяжитесь с нами
              </a>
            </HoverCardTrigger>
            <HoverCardContent className="w-72">
              <p className="text-sm font-semibold">Ответим в течение 5 минут</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Поможем подобрать услугу и рассчитаем точную стоимость по фото.
              </p>
            </HoverCardContent>
          </HoverCard>
        </p>
      </div>
    </section>
  );
}
