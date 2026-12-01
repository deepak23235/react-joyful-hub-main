import { useCallback, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEO from "@/components/SEO";
import ContactButtons from "@/components/ContactButtons";
import FaqSection from "@/components/FaqSection";
import { useLocationBySlug, useAreas, useModels } from "@/hooks/use-queries";
import NotFound from "./NotFound";
import { Skeleton } from "@/components/ui/skeleton";
import { ModelCardSkeleton } from "@/components/ModelCardSkeleton";
import { ArrowRight, MapPin } from "lucide-react";
import LocationSearch from "@/components/LocationSearch";
import { useLocationSearch } from "@/hooks/use-location-search";
import { escortsPath } from "@/lib/seo";
import AboutUs from "@/components/AboutUs";

const LocationPage = () => {
  const { locationSlug } = useParams<{ locationSlug: string }>();
  const { data: location, isLoading: locationLoading } = useLocationBySlug(locationSlug);
  const { data: allAreas, isLoading: areasLoading } = useAreas();
  const { data: allModels, isLoading: modelsLoading } = useModels();

  const loading = locationLoading || areasLoading || modelsLoading;

  const locationAreas = useMemo(
    () => (allAreas && location ? allAreas.filter((area) => area.locationId === location.id) : []),
    [allAreas, location],
  );

  const locationAreaIds = locationAreas.map((area) => area.id);
  const models = allModels
    ? allModels.filter((model) => locationAreaIds.includes(model.areaId))
    : [];

  const getAreaSlug = (areaId: string) =>
    locationAreas.find((area) => area.id === areaId)?.slug ?? "";

  const getAreaName = useCallback(
    (areaId: string) => locationAreas.find((area) => area.id === areaId)?.name ?? "",
    [locationAreas],
  );

  const { query, setQuery, filteredModels } = useLocationSearch(
    models,
    location?.name ?? "",
    getAreaName,
  );

  const locationFaqs = useMemo(() => {
    if (!location) return [];

    const areaNames = locationAreas.slice(0, 4).map((area) => area.name);
    const areaText = areaNames.length > 0
      ? ` Browse listings across ${areaNames.join(", ")}${locationAreas.length > 4 ? " and other live areas" : ""}.`
      : " Browse the live areas listed on this page.";

    return [
      {
        question: `How can I find profiles in ${location.name}?`,
        answer: `Choose a profile or search by name, city, or area on this page.${areaText}`,
      },
      {
        question: `Which areas of ${location.name} are available?`,
        answer: locationAreas.length > 0
          ? `Available areas currently include ${locationAreas.map((area) => area.name).join(", ")}. Availability can change as listings are updated.`
          : `The live directory has no listed areas for ${location.name} right now. Check back later for updated coverage.`,
      },
      {
        question: `How do I contact a profile in ${location.name}?`,
        answer: "Use the Call or WhatsApp button shown on the profile card or detail page. Confirm identity, availability, and every detail directly before making a decision.",
      },
      {
        question: `Are listings in ${location.name} verified?`,
        answer: "Some listing details may be reviewed for completeness, but visitors should independently confirm photos, identity, availability, and claims. Listing information can change.",
      },
    ];
  }, [location, locationAreas]);

  if (!loading && !location) return <NotFound />;

  return (
    <main className="flex min-h-screen flex-col">
      <SEO
        title={location ? `Call Girls in ${location.name} | Escort Profiles` : "Location"}
        description={location ? `Browse call girls and escort profiles in ${location.name}. Explore independent listings by area with direct call and WhatsApp contact options. Confirm details with the profile directly.` : undefined}
        image={location?.image}
        url={location ? escortsPath(locationSlug) : undefined}
        locationName={location?.name}
        breadcrumbs={location ? [{ name: location.name }] : undefined}
        itemList={models.slice(0, 50).map((model) => {
          const areaSlug = getAreaSlug(model.areaId);
          return {
            name: model.name,
            url: escortsPath(locationSlug, areaSlug, model.slug),
            image: (model.images && model.images[0]) || model.image,
          };
        })}
        faqs={locationFaqs}
      />

      {/* Hero banner */}
      <header className="relative h-48 md:h-64 hero-gradient">
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
          {loading ? (
            <Skeleton className="h-10 w-48" />
          ) : location ? (
            <h1 className="text-3xl font-bold tracking-tight text-primary-foreground drop-shadow md:text-4xl">
              Call Girls in {location.name}
            </h1>
          ) : null}
        </div>
      </header>

      {!loading && location && (
        <AboutUs
          locations={[]}
          city={location}
          areas={locationAreas}
          browseHref="#city-profiles"
          compact
        />
      )}

      <section id="city-profiles" className="py-12 flex-1" aria-labelledby="profiles-heading">
        <div className="container">
          {loading ? (
            <div className="mb-6">
              <Skeleton className="h-6 w-32 mb-4" />
              <Skeleton className="h-4 w-full max-w-2xl mb-2" />
              <Skeleton className="h-4 w-full max-w-xl mb-8" />
              <Skeleton className="h-6 w-48 mb-6" />
            </div>
          ) : location ? (
            <>
              <Breadcrumbs items={[{ label: location.name }]} />
              {location.description && (
                <p className="text-muted-foreground mb-8 max-w-2xl">
                  {location.description}
                </p>
              )}
              <LocationSearch
                query={query}
                onQueryChange={setQuery}
                resultCount={filteredModels.length}
                locationName={location.name}
              />
              <div className="mb-6 flex items-center justify-between">
                <h2 id="profiles-heading" className="text-xl font-semibold">
                  Escort Profiles in {location.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{filteredModels.length}</span>{" "}
                  result{filteredModels.length !== 1 ? "s" : ""}
                </p>
              </div>
            </>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <ModelCardSkeleton key={index} />
              ))
            ) : (
              filteredModels.map((model, cardIndex) => {
                const areaSlug = getAreaSlug(model.areaId);
                const area = locationAreas.find((item) => item.id === model.areaId);

                return (
                  <Link
                    key={model.id}
                    to={escortsPath(locationSlug, areaSlug, model.slug)}
                    className="group block overflow-hidden rounded-xl border bg-card card-elevated"
                  >
                    {model.images && model.images.length > 1 ? (
                      <div className="grid grid-cols-2 gap-1 aspect-[16/10] overflow-hidden">
                        {model.images.slice(0, 4).map((img: string, index: number) => (
                          <img
                            key={`${model.id}-img-${index}`}
                            src={img}
                            alt={`${model.name} in ${location?.name ?? "the area"} — profile photo ${index + 1}`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading={cardIndex < 3 ? undefined : "lazy"}
                            fetchPriority={cardIndex === 0 && index === 0 ? "high" : undefined}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={(model.images && model.images[0]) || model.image}
                          alt={`${model.name} in ${location?.name ?? "the area"}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading={cardIndex < 3 ? undefined : "lazy"}
                          fetchPriority={cardIndex === 0 ? "high" : undefined}
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-card-foreground transition-colors group-hover:text-accent">
                          {model.name}
                        </h3>
                        <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-accent" />
                      </div>
                      <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
                        {model.shortDescription}
                      </p>
                      <div className="flex items-center justify-between">
                        <ContactButtons phoneNumber={model.phoneNumber} size="sm" />
                        {area && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {area.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>

          {!loading && filteredModels.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              <p>No matches — try a nearby area or clear your search.</p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-3 text-accent hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {!loading && location && (
        <FaqSection
          items={locationFaqs}
          title={`Frequently Asked Questions About ${location.name}`}
          description={`Answers about browsing profiles and areas in ${location.name}.`}
        />
      )}
    </main>
  );
};

export default LocationPage;