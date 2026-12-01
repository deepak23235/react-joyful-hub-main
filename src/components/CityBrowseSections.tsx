import { useMemo } from "react";
import { Link } from "react-router-dom";
import CityModelCarousel from "./CityModelCarousel"; // Adjusted to relative path
import { escortsPath } from "@/lib/seo";
import type { Area, Location, Model } from "@/types";

interface Props {
  locations: Location[];
  areas: Area[];
  models: Model[];
}

/** One "Browse by {City}" section per city that has profiles. */
const CityBrowseSections = ({ locations, areas, models }: Props) => {
  const cities = useMemo(() => locations.map((location) => {
    const areaIds = new Set(areas.filter((area) => area.locationId === location.id).map((area) => area.id));
    return { location, models: models.filter((model) => areaIds.has(model.areaId)) };
  }).filter((entry) => entry.models.length > 0), [areas, locations, models]);

  return (
    <>
      {cities.map(({ location, models: cityModels }) => {
        const headingId = `browse-${location.slug}-heading`;
        return (
          <section key={location.id} id={`browse-${location.slug}`} className="section-padding scroll-mt-24 border-t" aria-labelledby={headingId}>
            <div className="container">
              <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-accent">Real profiles in {location.name}</p>
                  <h2 id={headingId} className="text-3xl font-semibold tracking-tight">Browse by {location.name}</h2>
                </div>
                <Link to={escortsPath(location.slug)} className="text-sm font-medium text-accent hover:underline">View all in {location.name} ({cityModels.length})</Link>
              </div>
              <CityModelCarousel location={location} areas={areas} models={cityModels} eagerFirstImage={false} />
            </div>
          </section>
        );
      })}
    </>
  );
};

export default CityBrowseSections;

