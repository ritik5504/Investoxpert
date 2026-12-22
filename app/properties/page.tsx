import Image from "next/image";
import type { Metadata } from "next";
import BrandLogo from "@/components/BrandLogo";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Property Search | InvestoXpert",
  description: "Browse featured residential property opportunities from InvestoXpert.",
};

type PropertiesPageProps = {
  searchParams: Promise<{
    mode?: string | string[];
    q?: string | string[];
    type?: string | string[];
  }>;
};

function getValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const params = await searchParams;
  const mode = getValue(params.mode) || "Buy";
  const query = getValue(params.q).trim();
  const type = getValue(params.type) || "Residential";
  const normalizedQuery = query.toLocaleLowerCase("en-IN");
  const matches = mode === "Rent" || mode === "AI ✦" || type !== "Residential"
    ? []
    : projects.filter((project) =>
        `${project.name} ${project.place} ${project.developer}`.toLocaleLowerCase("en-IN").includes(normalizedQuery),
      );

  const emptyMessage = mode === "Rent"
    ? "Rental listings are not available online yet."
    : mode === "AI ✦"
      ? "AI-assisted property search is not connected yet. Try a keyword search or talk to an advisor."
      : type !== "Residential"
      ? "Commercial listings are not available online yet."
      : "No properties match this search.";

  return (
    <main className="properties-page">
      <header className="properties-header">
        <div className="wrap properties-top">
          <BrandLogo />
          <a className="btn ghost" href="/">Back to home</a>
        </div>
      </header>
      <section className="wrap section">
        <p className="label">PROPERTY SEARCH</p>
        <h1>
          {query
            ? `Results for “${query}”`
            : mode === "Rent"
              ? "Explore Rental Properties"
              : mode === "AI ✦"
                ? "AI Property Search"
                : type === "Commercial"
                  ? "Explore Commercial Properties"
                  : "Explore Featured Properties"}
        </h1>
        <p className="muted">
          {matches.length
            ? `${matches.length} residential ${matches.length === 1 ? "property" : "properties"} available to buy`
            : mode === "AI ✦" || mode === "Rent" || type !== "Residential"
              ? "Our advisors can help you find the right option and confirm current availability."
              : "Browse verified opportunities and speak with an advisor for personalized guidance."}
        </p>
        {matches.length ? (
          <div className="grid four property-results">
            {matches.map((project, index) => (
              <article className="card project-card" key={project.name}>
                <div className="project-image">
                  <Image src={project.image} alt={project.name} width={1200} height={650} loading={index === 0 ? "eager" : "lazy"} />
                  <span className="project-badge">{project.badge}</span>
                  <span className={`project-developer ${project.developerClass}`}>{project.developer}</span>
                </div>
                <div className="body">
                  <h2>{project.name}</h2>
                  <p className="muted">{project.place}</p>
                  <p><strong>{project.price}</strong> <span className="muted">Onwards</span></p>
                  <p className="muted">{project.bhk}</p>
                  <p className="muted">Possession: {project.date}</p>
                  <a className="btn" href="/#contact">Ask about this property</a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="property-empty">
            <h2>{emptyMessage}</h2>
            <p>Our advisors can help you find the right option and confirm current availability.</p>
            <a className="btn" href="/#contact">Talk to an advisor</a>
          </div>
        )}
      </section>
    </main>
  );
}
