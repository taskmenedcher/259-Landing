import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Check, ChevronsUpDown, MapPin } from "lucide-react";
import { SITE } from "@/data/siteData";

export default function DistrictSearchSection() {
  const [open, setOpen] = useState(false);
  const [district, setDistrict] = useState("");
  const [query, setQuery] = useState("");

  const filtered = SITE.districts.filter((d) => d.toLowerCase().includes(query.toLowerCase()));

  return (
    <section id="districts" className="bg-secondary/40 py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Проверка адреса
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Работаем в вашем районе?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Начните вводить название района — мы подскажем среднее время выезда.
          </p>
        </div>

        <Card className="mx-auto mt-10 max-w-xl shadow-float">
          <CardContent className="pt-6">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" className="w-full justify-between">
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    {district || "Выберите район…"}
                  </span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0" align="center">
                <Command>
                  <CommandInput placeholder="Введите район…" value={query} onValueChange={setQuery} />
                  <CommandList>
                    <CommandEmpty>Район не найден — позвоните нам, проверим.</CommandEmpty>
                    <CommandGroup>
                      {filtered.map((d) => (
                        <CommandItem
                          key={d}
                          value={d}
                          onSelect={() => {
                            setDistrict(d);
                            setOpen(false);
                            setQuery("");
                          }}
                        >
                          <Check className={`mr-2 h-4 w-4 ${district === d ? "opacity-100" : "opacity-0"}`} />
                          {d}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            {district && (
              <div className="mt-4 rounded-xl bg-secondary/60 p-4 text-center">
                <p className="text-sm font-bold">{district}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Мастера приедут в среднем за 1,5–2 часа. Выезд бесплатный.
                </p>
              </div>
            )}

            <ScrollArea className="mt-5 h-24 rounded-lg border bg-card p-3">
              <div className="flex flex-wrap gap-1.5">
                {SITE.districts.map((d) => (
                  <Badge
                    key={d}
                    variant="outline"
                    className="cursor-pointer text-[11px] hover:border-primary hover:text-primary"
                    onClick={() => setDistrict(d)}
                  >
                    {d}
                  </Badge>
                ))}
              </div>
            </ScrollArea>

            <Input
              className="mt-4"
              placeholder="Или введите улицу и дом"
              aria-label="Улица и дом"
            />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
