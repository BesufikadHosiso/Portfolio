import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-image-preview": "none",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 pb-24 pt-16 sm:pt-20 lg:px-8 lg:pb-32">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">404</p>
        <h1
          id="content"
          tabIndex={-1}
          className="mt-4 text-balance text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl"
        >
          Page not found
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Go home</Button>
          <Button href="/#projects" variant="secondary">
            View work
          </Button>
        </div>
      </div>
    </main>
  );
}
