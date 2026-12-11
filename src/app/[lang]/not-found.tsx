import Link from "next/link";
import { Embers } from "@/components/Embers";

/** Shown for unknown addresses. Bilingual, because the language can't be known here. */
export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-24">
      <div aria-hidden className="absolute -bottom-60 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-ember/25 blur-[120px]" />
      <Embers density={1.2} className="-z-10" />
      <div className="container-x text-center">
        <p className="outline-text font-display text-[10rem] font-extrabold leading-none sm:text-[16rem]">404</p>
        <h1 className="h-display mt-4 text-4xl text-bone sm:text-6xl">
          Page introuvable
          <span className="h-serif fire-text block pb-1 text-[0.9em]">Page not found</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-bone/70">
          Cette page n&apos;existe pas ou a été déplacée. · This page doesn&apos;t exist or has moved.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/fr" className="btn btn-fire">Retour à l&apos;accueil</Link>
          <Link href="/en" className="btn btn-line">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
