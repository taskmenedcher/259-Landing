import { CheckCircle2, Droplets, Home } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { IMAGES } from "@/data/siteData";

const facts = [
  { label: "Довольных клиентов", value: 98 },
  { label: "Заказов с гарантией", value: 100 },
  { label: "Возвращаются снова", value: 87 },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="container-section grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img
            src={IMAGES.aboutTeam}
            alt="Мастер компании готовит оборудование"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-float-lg"
            loading="lazy"
          />
          <img
            src={IMAGES.aboutEquipment}
            alt="Профессиональное оборудование для химчистки"
            className="absolute -bottom-6 -right-4 hidden w-56 rounded-2xl border-4 border-card object-cover shadow-float sm:block"
            loading="lazy"
          />
          <div className="absolute -left-3 top-6 rounded-2xl bg-card px-4 py-3 shadow-float">
            <div className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-primary" />
              <div>
                <p className="font-heading text-sm font-extrabold">с 2014 года</p>
                <p className="text-xs text-muted-foreground">на рынке химчистки</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            О компании
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            «Чистый Дом» — химчистка, которой доверяют
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Мы работаем с 2014 года и за это время вычистили более 18 400 ковров, диванов и салонов
            автомобилей. В команде — 12 сертифицированных мастеров с профессиональным оборудованием
            премиум-класса. Каждая работа принимается лично клиентом, а на все услуги действует
            гарантия 14 дней.
          </p>

          <Separator className="my-6" />

          <div className="space-y-3">
            {facts.map((f) => (
              <div key={f.label}>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    {f.label}
                  </span>
                  <span className="text-primary">{f.value}%</span>
                </div>
                <Progress value={f.value} className="mt-1.5 h-2" />
              </div>
            ))}
          </div>

          <Button asChild size="lg" className="mt-7">
            <a href="#booking">
              <Home className="mr-2 h-4 w-4" />
              Вызвать мастера
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
