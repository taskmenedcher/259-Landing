import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { SERVICES } from "@/data/siteData";

const TIPS = [
  { title: "Как вывести пятно от кофе самостоятельно", excerpt: "Промокните салфеткой, но не трите: так пятно уйдёт глубже в волокна.", service: SERVICES[0] },
  { title: "Почему диван «выветривается» и теряет цвет", excerpt: "Ультрафиолет и пыль разрушают краситель — регулярная чистка продлевает яркость.", service: SERVICES[1] },
  { title: "Матрас: гигиена, о которой забывают", excerpt: "Матрас нужно чистить каждые 6 месяцев — как и менять бельё.", service: SERVICES[3] },
  { title: "Подготовка авто к химчистке салона", excerpt: "Уберите личные вещи — мастер начнёт работу сразу по приезде.", service: SERVICES[4] },
  { title: "Шторы на весу: миф или реальность", excerpt: "Паровая чистка не снимает карнизы и не даёт усадку ткани.", service: SERVICES[5] },
  { title: "Ковролин в детской: что важно знать", excerpt: "Только гипоаллергенные средства и быстрая сушка — здоровье ребёнка прежде всего.", service: SERVICES[0] },
];

const PAGE_SIZE = 4;

export default function BlogSection() {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(TIPS.length / PAGE_SIZE);
  const visible = TIPS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section id="blog" className="bg-card py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Блог
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Советы по уходу за коврами и мебелью
          </h2>
        </div>

        <Breadcrumb className="mt-6 flex justify-center">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#hero">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Советы по уходу</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {visible.map((tip) => (
            <Card key={tip.title} className="transition-all duration-300 hover:shadow-float">
              <CardContent className="pt-6">
                <Badge variant="secondary" className="text-[11px]">{tip.service.title}</Badge>
                <h3 className="mt-3 font-heading text-lg font-bold">{tip.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tip.excerpt}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Pagination className="mt-10">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.max(1, p - 1));
                }}
                aria-disabled={page === 1}
                className={page === 1 ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href="#"
                  isActive={page === p}
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(p);
                  }}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.min(pages, p + 1));
                }}
                aria-disabled={page === pages}
                className={page === pages ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </section>
  );
}
