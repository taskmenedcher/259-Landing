import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Sparkles, Sofa, Car, Baby, Building2, Wind } from "lucide-react";
import { ADDONS } from "@/data/siteData";

const iconMap: Record<string, typeof Sparkles> = {
  Sofa,
  Car,
  Baby,
  Building2,
  Wind,
  Sparkles,
};

export default function AddonsSection() {
  return (
    <section id="addons" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Дополнительно
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Дополнительные опции
          </h2>
          <p className="mt-3 text-muted-foreground">
            Переключатель покажет, входит ли опция в стоимость базовой чистки.
          </p>
        </div>

        <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3">
          <Label htmlFor="addons-mode" className="text-sm font-semibold">Без включённого</Label>
          <Switch id="addons-mode" defaultChecked />
          <Label htmlFor="addons-mode" className="text-sm font-semibold">Всё включено</Label>
        </div>

        <Tabs defaultValue="all" className="mt-8">
          <TabsList className="mx-auto flex-wrap justify-center">
            <TabsTrigger value="all">Все</TabsTrigger>
            <TabsTrigger value="home">Для дома</TabsTrigger>
            <TabsTrigger value="auto">Для авто</TabsTrigger>
            <TabsTrigger value="pro">Для бизнеса</TabsTrigger>
          </TabsList>

          {["all", "home", "auto", "pro"].map((tab) => (
            <TabsContent key={tab} value={tab} className="mt-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ADDONS.filter((a) => tab === "all" || a.category === tab).map((addon) => {
                  const Icon = iconMap[addon.icon] ?? Sparkles;
                  return (
                    <Card key={addon.title} className="transition-all duration-300 hover:shadow-float">
                      <CardContent className="flex items-start gap-3.5 pt-5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-bold">{addon.title}</h3>
                            <Badge variant="secondary" className="text-[11px]">{addon.price}</Badge>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {addon.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
