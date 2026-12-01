import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ContactButtons from "@/components/ContactButtons";
import { cn } from "@/lib/utils";
import { escortsPath } from "@/lib/seo";
import type { Area, Location, Model } from "@/types";

interface Props {
  location: Location;
  areas: Area[];
  models: Model[];
  /** Load the first image eagerly (only for the first carousel on the page). */
  eagerFirstImage?: boolean;
}

/** Profile carousel with page dots for a single city. */
const CityModelCarousel = ({ location, areas, models, eagerFirstImage = true }: Props) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [slideCount, setSlideCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCurrent(api.selectedScrollSnap());
      setSlideCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);

  const visibleModels = models.slice(0, 12);
  const areaFor = (areaId: string) => areas.find((area) => area.id === areaId);

  return (
    <>
      <Carousel key={location.id} setApi={setApi} opts={{ align: "start", loop: visibleModels.length > 4 }} aria-label={`${location.name} profiles`}>
        <CarouselContent>
          {visibleModels.map((model, index) => {
            const area = areaFor(model.areaId);
            if (!area) return null;
            const profileUrl = escortsPath(location.slug, area.slug, model.slug);
            return (
              <CarouselItem key={model.id} className="sm:basis-1/2 lg:basis-1/4" aria-label={`${index + 1} of ${visibleModels.length}`}>
                <article className="h-full overflow-hidden rounded-xl border bg-card card-elevated">
                  <Link to={profileUrl} className="group block">
                    <div className="aspect-[4/5] overflow-hidden bg-muted">
                      <img src={model.images?.[0] || model.image} alt={`${model.name} in ${area.name}, ${location.name}`} width="480" height="600" loading={index === 0 && eagerFirstImage ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="px-4 pt-4">
                      <h3 className="text-lg font-semibold group-hover:text-accent">{model.name}</h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {area.name}, {location.name}</p>
                      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{model.shortDescription}</p>
                    </div>
                  </Link>
                  <div className="p-4"><ContactButtons phoneNumber={model.phoneNumber} size="sm" /></div>
                </article>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="left-2 top-1/2" />
        <CarouselNext className="right-2 top-1/2" />
      </Carousel>
      {slideCount > 1 && (
        <div className="mt-6 flex justify-center gap-2" aria-label={`${location.name} carousel pages`}>
          {Array.from({ length: slideCount }).map((_, index) => (
            <button key={index} type="button" onClick={() => api?.scrollTo(index)} aria-label={`Go to ${location.name} carousel page ${index + 1}`} aria-current={current === index ? "true" : undefined} className={cn("h-2.5 rounded-full transition-all", current === index ? "w-7 bg-accent" : "w-2.5 bg-muted-foreground/40")} />
          ))}
        </div>
      )}
    </>
  );
};

export default CityModelCarousel;
