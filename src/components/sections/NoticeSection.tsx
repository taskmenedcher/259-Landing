import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock3, ShieldAlert, Info } from "lucide-react";

export default function NoticeSection() {
  return (
    <section id="notice" className="py-16 sm:py-20">
      <div className="container-section max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Важно знать
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Полезная информация перед заказом
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          <Alert>
            <Clock3 className="h-4 w-4" />
            <AlertTitle>Время высыхания</AlertTitle>
            <AlertDescription>
              После экстракционной чистки мебель высыхает за 2–4 часа. Ускорить процесс поможет
              открытое окно или вентилятор.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle>Старые пятна и «нетлерантные» ткани</AlertTitle>
            <AlertDescription>
              Некоторые пятна (отбеливатель, краска, ржавчина) и деликатные ткани (шёлк, вискоза)
              могут не подлежать мокрой чистке. Мастер предупредит о рисках до начала работ.
            </AlertDescription>
          </Alert>
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Подготовка к визиту</AlertTitle>
            <AlertDescription>
              Освободите доступ к мебели и уберите хрупкие предметы. Всё остальное — техника,
              средства, плёнки — мастер привозит с собой.
            </AlertDescription>
          </Alert>
        </div>

        <Separator className="my-10" />

        <div className="space-y-3">
          <p className="text-sm font-bold text-muted-foreground">
            Загружаем свежие советы по уходу…
          </p>
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
