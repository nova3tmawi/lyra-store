// src/app/journeys/[journeySlug]/page.tsx

import { journeysData } from "@/_data/journeys";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function JourneyPage({ params }: { params: { journeySlug: string } }) {
  const journey = journeysData.find(j => j.slug === params.journeySlug);

  if (!journey) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <AnimatedSection>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
            {journey.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-[var(--muted)]">
            {journey.welcomeMessage}
          </p>
        </div>
      </AnimatedSection>
      
      <AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {journey.categories.map((category) => (
            <Link key={category.link} href={category.link}>
              <div className="group relative aspect-square bg-gray-800 rounded-lg overflow-hidden">
                <Image 
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center p-6">
                  <h2 className="text-2xl font-bold text-white text-center">{category.name}</h2>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}