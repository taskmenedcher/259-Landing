import { useMemo, useState } from "react";
import { Search, Droplets } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/data/siteData";

export default function CalculatorSection() {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<{ item: string; price: number; qty: number }[]>([]);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(
    () => PRICING.filter((p) => p.item.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const total = picked.reduce((s, p) => s + p.price * p.qty, 0);

  const add = (item: string, price: number) => {
    setPicked((prev) => {
      const found = prev.find((p) => p.item === item);
      if (found) return prev.map((p) => (p.item === item ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { item, price, qty: 1 }];
    });
    setOpen(false);
  };

  const changeQty = (item: string, delta: number) => {
    setPicked((prev) =>
      prev
        .map((p) => (p.item === item ? { ...p, qty: Math.max(0, p.qty + delta) } : p))
        .filter((p) => p.qty > 0)
    );
  };

  return (
    <section id="calculator" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Калькулятор
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Рассчитайте стоимость за 30 секунд
          </h2>
        </div>

        <Card className="mx-auto mt-10 max-w-3xl shadow-float">
          <CardContent className="grid gap-6 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-bold">Добавьте позиции</p>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" role="combobox" className="mt-3 w-full justify-between">
                    <span className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-primary" />
                      Выбрать услугу…
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0" align="start" sideOffset={6}>
                  <Command>
                    <CommandInput
                      placeholder="Поиск услуги…"
                      value={query}
                      onValueChange={setQuery}
                    />
                    <CommandList>
                      <CommandEmpty>Ничего не найдено</CommandEmpty>
                      <CommandGroup>
                        {filtered.map((p) => (
                          <CommandItem key={p.item} value={p.item} onSelect={() => add(p.item, p.price)}>
                            <span className="flex-1">{p.item}</span>
                            <span className="text-xs text-muted-foreground">
                              {p.price.toLocaleString("ru-RU")} ₽/{p.unit}
                            </span>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              <div className="mt-4 space-y-2">
                {picked.length === 0 && (
                  <p className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                    Пока ничего не выбрано
                  </p>
                )}
                {picked.map((p) => (
                  <div key={p.item} className="flex items-center justify-between rounded-lg border bg-card px-3 py-2">
                    <div>
                      <p className="text-sm font-semibold">{p.item}</p>
                      <p className="text-xs text-muted-foreground">
                        {p.price.toLocaleString("ru-RU")} ₽ × {p.qty}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => changeQty(p.item, -1)}>−</Button>
                      <span className="w-5 text-center text-sm font-bold">{p.qty}</span>
                      <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => changeQty(p.item, 1)}>+</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col rounded-2xl bg-secondary/50 p-5">
              <p className="text-sm font-bold text-foreground/80">Ваш расчёт</p>
              <p className="mt-4 font-heading text-4xl font-extrabold text-primary">
                {total.toLocaleString("ru-RU")} ₽
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Предварительная стоимость. Точную цену мастер назовёт на месте.
              </p>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Позиций выбрано</span>
                  <span className="font-semibold">{picked.reduce((s, p) => s + p.qty, 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Средняя скидка при заказе от 5 000 ₽</span>
                  <span className="font-semibold text-success">{total >= 5000 ? "10%" : "—"}</span>
                </div>
              </div>
              <Progress
                value={Math.min(100, (total / 10000) * 100)}
                className="mt-4 h-2"
                aria-label="До скидки"
              />
              <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                <Droplets className="h-3 w-3 text-primary" />
                {total >= 10000
                  ? "Максимальная скидка — ваша!"
                  : "До максимальной скидки осталось немного"}
              </p>
              <Button asChild className="mt-5 w-full">
                <a href="#booking">Перейти к записи</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
