import { ShieldCheck, RefreshCcw, FileCheck, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/data/siteData";

const icons = [RefreshCcw, ShieldCheck, FileCheck, Lock];

export default function GuaranteesSection() {
  return (
    <section id="guarantees" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Гарантии
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Вы ничем не рискуете
          </h2>
        </div>

        <Alert className="mx-auto mt-8 max-w-3xl border-success/40 bg-success/5">
          <ShieldCheck className="h-5 w-5 text-success" />
          <AlertTitle className="text-success">Гарантия «Деньги назад»</AlertTitle>
          <AlertDescription>
            Если результат чистки вас не устроит, мы вернём полную стоимость или повторим работу
            бесплатно — вы выбираете сами.
          </AlertDescription>
        </Alert>

        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          {SITE.guarantees.map((g, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Card key={g} className="transition-all duration-300 hover:shadow-float">
                <CardContent className="flex items-start gap-3.5 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="pt-1.5 text-sm font-semibold leading-relaxed">{g}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
