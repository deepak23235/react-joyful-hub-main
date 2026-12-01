import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CityModelCarousel from "./CityModelCarousel"; // Adjust the path as necessary
import { cn } from "@/lib/utils";
import { escortsPath } from "@/lib/seo";
import type { Area, Location, Model } from "@/types";

interface Props {
  locations: Location[];
  areas: Area[];
  models: Model[];
}

const LocationModelCarousel = ({ locations, areas, models }: Props) => {
  const availableLocations = useMemo(() => locations.map((location) => {
    const areaIds = new Set(areas.filter((area) => area.locationId === location.id).map((area) => area.id));
    return { location, models: models.filter((model) => areaIds.has(model.areaId)) };
  }).filter((entry) => entry.models.length > 0), [areas, locations, models]);

  const defaultId = availableLocations.find(({ location }) => location.name.toLowerCase() === "mumbai")?.location.id
    ?? availableLocations[0]?.location.id ?? "";
  const [selectedId, setSelectedId] = useState(defaultId);

  useEffect(() => {
    if (!selectedId && defaultId) setSelectedId(defaultId);
  }, [defaultId, selectedId]);

  const selected = availableLocations.find(({ location }) => location.id === selectedId) ?? availableLocations[0];
  if (!selected) return null;

  return (
    <section id="browse-by-location" className="section-padding scroll-mt-24" aria-labelledby="browse-location-heading">
      <div className="container">
        <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-accent">Real profiles, grouped by city</p>
            <h2 id="browse-location-heading" className="text-3xl font-semibold tracking-tight">Browse by Location</h2>
          </div>
          <Link to={escortsPath(selected.location.slug)} className="text-sm font-medium text-accent hover:underline">View all in {selected.location.name}</Link>
        </div>
        <div className="mb-7 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Profile locations">
          {availableLocations.map(({ location, models: locationModels }) => (
            <button
              key={location.id}
              type="button"
              role="tab"
              aria-selected={selected.location.id === location.id}
              onClick={() => setSelectedId(location.id)}
              className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selected.location.id === location.id ? "border-accent bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:text-foreground")}
            >
              {location.name} <span className="ml-1 opacity-80">({locationModels.length})</span>
            </button>
          ))}
        </div>
        <CityModelCarousel key={selected.location.id} location={selected.location} areas={areas} models={selected.models} />
      </div>
    </section>
  );
};

export default LocationModelCarousel;
