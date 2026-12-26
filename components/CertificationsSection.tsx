"use client";

import { useEffect, useState } from "react";

export type CertificateItem = {
  title: string;
  sub: string;
  images: { src: string; label: string }[];
};

export default function CertificationsSection({ certs }: { certs: CertificateItem[] }) {
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const openCert = (cert: CertificateItem) => {
    setSelected(cert);
    setImageIndex(0);
  };

  const closeCert = () => {
    setSelected(null);
    setImageIndex(0);
  };

  const goPrev = () => {
    if (!selected || selected.images.length <= 1) return;
    setImageIndex((prev) => (prev - 1 + selected.images.length) % selected.images.length);
  };

  const goNext = () => {
    if (!selected || selected.images.length <= 1) return;
    setImageIndex((prev) => (prev + 1) % selected.images.length);
  };

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCert();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const activeImage = selected ? selected.images[imageIndex] : null;
  const hasMultiple = Boolean(selected && selected.images.length > 1);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {certs.map((cert) => (
          <button
            key={cert.title + cert.sub}
            type="button"
            onClick={() => openCert(cert)}
            className="group flex w-full items-center gap-4 rounded-3xl bg-cream px-5 py-4 text-left ring-1 ring-sand transition hover:bg-white hover:shadow-[0_8px_24px_rgba(121,13,22,0.08)] hover:ring-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:px-6"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-burgundy/40 text-xs text-burgundy transition group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-cream">
              ✓
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-base text-burgundy group-hover:underline">{cert.title}</span>
              {cert.sub && <span className="text-sm font-light">{cert.sub}</span>}
            </div>
            <span className="shrink-0 text-xs font-medium tracking-wider text-burgundy/60 transition group-hover:text-burgundy">
              {cert.images.length > 1 ? `View (${cert.images.length}) ↗` : "View ↗"}
            </span>
          </button>
        ))}
      </div>

      {selected && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={closeCert}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-sand bg-cream shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <h4 className="text-lg font-semibold text-burgundy sm:text-xl">{selected.title}</h4>
                <p className="text-sm font-light text-ink/80">
                  {activeImage.label}
                  {hasMultiple ? ` · ${imageIndex + 1} / ${selected.images.length}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={activeImage.src}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden rounded-full border border-burgundy/40 px-3 py-1.5 text-xs font-medium text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-cream sm:inline-flex"
                >
                  Open full ↗
                </a>
                <button
                  type="button"
                  onClick={closeCert}
                  aria-label="Close certificate preview"
                  className="flex size-9 items-center justify-center rounded-full border border-burgundy/30 text-lg leading-none text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-cream"
                >
                  ×
                </button>
              </div>
            </div>

            {hasMultiple && (
              <div className="flex flex-wrap gap-2 border-b border-sand bg-white/60 px-5 py-3 sm:px-6">
                {selected.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      i === imageIndex
                        ? "bg-burgundy text-cream"
                        : "border border-sand bg-cream text-burgundy hover:border-burgundy"
                    }`}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-white p-4 sm:p-6">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous certificate"
                  className="absolute left-3 z-10 flex size-10 items-center justify-center rounded-full border border-sand bg-cream/90 text-lg text-burgundy shadow transition hover:border-burgundy hover:bg-burgundy hover:text-cream"
                >
                  ←
                </button>
              )}

              <img
                src={activeImage.src}
                alt={`${selected.title} — ${activeImage.label}`}
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-sm"
              />

              {hasMultiple && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next certificate"
                  className="absolute right-3 z-10 flex size-10 items-center justify-center rounded-full border border-sand bg-cream/90 text-lg text-burgundy shadow transition hover:border-burgundy hover:bg-burgundy hover:text-cream"
                >
                  →
                </button>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-sand px-5 py-3 text-xs text-ink/70 sm:hidden">
              <a
                href={activeImage.src}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-burgundy underline"
              >
                Open full size ↗
              </a>
              <span>Tap outside to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
