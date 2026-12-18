import { useMemo, useState } from "react";
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PRICING, SERVICES } from "@/data/siteData";

type SortKey = "item" | "price";

export default function WorksTableSection() {
  const [sortAsc, setSortAsc] = useState(true);
  const [sortBy, setSortBy] = useState<SortKey>("item");
  const [onlyWithWarranty, setOnlyWithWarranty] = useState(false);

  const rows = useMemo(() => {
    const combined = [
      ...PRICING.map((p) => ({ item: p.item, price: p.price, unit: p.unit, note: p.note, category: "Прайс" })),
      ...SERVICES.map((s) => ({ item: s.title, price: 0, unit: "услуга", note: s.duration, category: "Услуга" })),
    ];
    const filtered = onlyWithWarranty ? combined.filter((r) => r.category === "Прайс") : combined;
    return filtered.sort((a, b) => {
      if (sortBy === "price") return sortAsc ? a.price - b.price : b.price - a.price;
      return sortAsc ? a.item.localeCompare(b.item, "ru") : b.item.localeCompare(a.item, "ru");
    });
  }, [sortBy, sortAsc, onlyWithWarranty]);

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) setSortAsc((v) => !v);
    else {
      setSortBy(key);
      setSortAsc(true);
    }
  };

  return (
    <section id="works" className="bg-card py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Объекты и работы
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Полный перечень работ
          </h2>
        </div>

        <Card className="mx-auto mt-10 max-w-4xl shadow-float">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
            <div>
              <CardTitle>Что мы делаем</CardTitle>
              <CardDescription>Сортируйте и фильтруйте список</CardDescription>
            </div>
            <div className="flex items-center gap-2.5">
              <Checkbox id="warranty" checked={onlyWithWarranty} onCheckedChange={(c) => setOnlyWithWarranty(c === true)} />
              <Label htmlFor="warranty" className="cursor-pointer text-sm font-semibold">
                Только с гарантией
              </Label>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[420px] rounded-lg border pr-3">
              <Table>
                <TableHeader className="sticky top-0 bg-card">
                  <TableRow>
                    <TableHead>
                      <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={() => toggleSort("item")}>
                        Позиция <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={() => toggleSort("price")}>
                        Цена <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead className="hidden text-right sm:table-cell">Ед.</TableHead>
                    <TableHead className="hidden text-right md:table-cell">Детали</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={`${row.category}-${row.item}`}>
                      <TableCell className="font-semibold">
                        <span className="flex items-center gap-2">
                          {row.item}
                          <Badge variant="outline" className="text-[10px]">{row.category}</Badge>
                        </span>
                      </TableCell>
                      <TableCell className="font-bold text-primary">
                        {row.price > 0 ? `${row.price.toLocaleString("ru-RU")} ₽` : "—"}
                      </TableCell>
                      <TableCell className="hidden text-right text-muted-foreground sm:table-cell">{row.unit}</TableCell>
                      <TableCell className="hidden text-right text-muted-foreground md:table-cell">{row.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
            <p className="mt-4 flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <ChevronDown className="h-3.5 w-3.5" />
              Прокрутите список, чтобы увидеть все позиции
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
