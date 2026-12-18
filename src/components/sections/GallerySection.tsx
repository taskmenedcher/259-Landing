import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GALLERY } from "@/data/siteData";

export default function GallerySection() {
  return (
    <section id="gallery" className="py-16 sm:py-20">
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Галерея
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Наши работы в деталях
          </h2>
          <p className="mt-3 text-muted-foreground">
            Нажмите на фото, чтобы рассмотреть процесс и результат.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((photo, i) => (
            <Dialog key={`${photo.caption}-${i}`}>
              <DialogTrigger asChild>
                <Card className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-float">
                  <div className="relative">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <p className="p-3 text-sm font-semibold text-white">{photo.caption}</p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="absolute left-2 top-2 bg-card/85 text-[10px]"
                    >
                      {photo.tag}
                    </Badge>
                  </div>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl p-0 overflow-hidden">
                <DialogTitle className="sr-only">{photo.caption}</DialogTitle>
                <img src={photo.src} alt={photo.caption} className="max-h-[75vh] w-full object-cover" />
                <DialogHeader className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/80 to-transparent p-5">
                  <p className="text-sm font-semibold text-white">{photo.caption}</p>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
