import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PRICING } from "@/data/siteData";

export default function PricingSection() {
  const [withDiscount, setWithDiscount] = useState(false);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const rows = useMemo(
    () => PRICING.map((p) => ({ ...p, final: withDiscount ? Math.round(p.price * 0.9) : p.price })),
    [withDiscount]
  );

  const total = rows.reduce((sum, r) => sum + (selected[r.item] ? r.final : 0), 0);
  const selectedCount = Object.values(selected).filter(Boolean).length;

  return (
    <section id="pricing" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Прайс-лист
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Прозрачные цены без сюрпризов
          </h2>
          <p className="mt-3 text-muted-foreground">
            Отметьте нужные позиции — предварительная стоимость посчитается автоматически.
          </p>
        </div>

        <Card className="mx-auto mt-10 max-w-4xl shadow-float">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Стоимость услуг</CardTitle>
              <CardDescription>Цены действуют по Москве в пределах МКАД</CardDescription>
            </div>
            <div className="flex items-center gap-2.5">
              <Switch id="discount" checked={withDiscount} onCheckedChange={setWithDiscount} />
              <Label htmlFor="discount" className="cursor-pointer text-sm font-semibold">
                Со скидкой 10%
              </Label>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead />
                  <TableHead>Услуга</TableHead>
                  <TableHead className="text-right">Цена</TableHead>
                  <TableHead className="hidden text-right sm:table-cell">За</TableHead>
                  <TableHead className="hidden text-right md:table-cell">Примечание</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.item} className="group">
                    <TableCell>
                      <input
                        type="checkbox"
                        aria-label={`Выбрать ${row.item}`}
                        checked={!!selected[row.item]}
                        onChange={(e) =>
                          setSelected((prev) => ({ ...prev, [row.item]: e.target.checked }))
                        }
                        className="h-4 w-4 cursor-pointer accent-[hsl(var(--primary))]"
                      />
                    </TableCell>
                    <TableCell className="font-semibold">{row.item}</TableCell>
                    <TableCell className="text-right">
                      <span className={withDiscount ? "font-bold text-success" : "font-bold"}>
                        {row.final.toLocaleString("ru-RU")} ₽
                      </span>
                      {withDiscount && (
                        <span className="ml-2 text-xs text-muted-foreground line-through">
                          {row.price.toLocaleString("ru-RU")} ₽
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="hidden text-right text-muted-foreground sm:table-cell">
                      {row.unit}
                    </TableCell>
                    <TableCell className="hidden text-right text-muted-foreground md:table-cell">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="inline-flex cursor-help items-center gap-1">
                              {row.note}
                              <Info className="h-3.5 w-3.5 opacity-50" />
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>Уточняйте детали у оператора</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Separator className="my-5" />

            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                {selectedCount > 0
                  ? `Выбрано позиций: ${selectedCount}`
                  : "Отметьте услуги для предварительного расчёта"}
              </p>
              <div className="flex items-center gap-4">
                <p className="font-heading text-xl font-extrabold">
                  Итого:{" "}
                  <span className={total > 0 ? "text-primary" : "text-muted-foreground"}>
                    {total.toLocaleString("ru-RU")} ₽
                  </span>
                </p>
                <Button asChild disabled={total === 0}>
                  <a href="#booking">Оформить заказ</a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
