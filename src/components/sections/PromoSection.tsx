import { useState } from "react";
import { BadgePercent, PartyPopper } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function PromoSection() {
  const { toast } = useToast();
  const [promo, setPromo] = useState("");
  const [occasion, setOccasion] = useState("new-client");

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: promo.trim() ? "Промокод применён" : "Введите промокод",
      description: promo.trim()
        ? `Скидка по промокоду «${promo.trim().toUpperCase()}» будет учтена при расчёте.`
        : "Подсказка: для новых клиентов действует скидка 10% без промокода.",
    });
  };

  return (
    <section id="promo" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Акции
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Скидки для каждого случая
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 lg:grid-cols-2">
          <Card className="shadow-float">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BadgePercent className="h-5 w-5 text-primary" />
                Проверьте промокод
              </CardTitle>
              <CardDescription>
                Введите код из рассылки или соцсетей — покажем размер скидки.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={apply} className="flex gap-2">
                <Input
                  placeholder="Например: CHISTYI10"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  className="uppercase"
                />
                <Button type="submit" variant="outline">Проверить</Button>
              </form>
              <Separator className="my-5" />
              <div className="space-y-2.5 text-sm">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Первый заказ</span>
                  <span className="font-bold text-success">−10%</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Заказ от 5 000 ₽</span>
                  <span className="font-bold text-success">−10%</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Второй объект в одном визите</span>
                  <span className="font-bold text-success">−15%</span>
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-float">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PartyPopper className="h-5 w-5 text-primary" />
                Скидка под повод
              </CardTitle>
              <CardDescription>Выберите повод — подскажем максимальную выгоду</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={occasion} onValueChange={setOccasion} className="space-y-3">
                {[
                  { value: "new-client", label: "Я новый клиент", hint: "−10% на первый заказ" },
                  { value: "regular", label: "Я постоянный клиент", hint: "−15% от второго объекта" },
                  { value: "birthday", label: "У меня день рождения", hint: "−20% в течение 7 дней" },
                ].map((opt) => (
                  <div
                    key={opt.value}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 transition-colors ${
                      occasion === opt.value ? "border-primary bg-secondary/50" : ""
                    }`}
                  >
                    <RadioGroupItem value={opt.value} id={`promo-${opt.value}`} />
                    <Label htmlFor={`promo-${opt.value}`} className="flex-1 cursor-pointer">
                      <span className="block text-sm font-semibold">{opt.label}</span>
                      <span className="text-xs text-muted-foreground">{opt.hint}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <Button asChild className="mt-5 w-full">
                <a href="#booking">Использовать скидку</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
