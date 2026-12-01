import { HeartHandshake, ShieldCheck } from "lucide-react";

const BLOCKS = [
  {
    id: "who-we-are",
    icon: ShieldCheck,
    eyebrow: "Our story",
    title: "Who We Are",
    body: "Finder Girls Near Me is one of the foremost online escort service websites in India. We aim to offer a convenient and safe place where customers can explore diverse professional services without any fears about their security. We maintain a low profile, we ensure quality, and we always put our customers first. That is why people across India looking for a great companion can rely on us as the right choice.",
  },
  {
    id: "benefits",
    icon: HeartHandshake,
    eyebrow: "Why choose us",
    title: "Benefits of Hiring Escort Services in India",
    body: "The escort services of Finder Girls Near Me let you discover how enjoyable good company can be. Have proper company at gatherings, conversations that help you relax, and guided tours of the local culture. Our discreet, professional companions will help you feel more confident, tailor each experience to your preferences, and make sure your privacy stays protected.",
  },
];

const WhoWeAreSection = () => (
  <section id="who-we-are-section" className="section-padding border-t" aria-label="Who we are and benefits">
    <div className="container grid gap-6 lg:grid-cols-2">
      {BLOCKS.map(({ id, icon: Icon, eyebrow, title, body }) => (
        <article key={id} id={id} className="surface-panel scroll-mt-28 p-6 md:p-8" aria-labelledby={`${id}-heading`}>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>
          </div>
          <h2 id={`${id}-heading`} className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{body}</p>
        </article>
      ))}
    </div>
  </section>
);

export default WhoWeAreSection;
