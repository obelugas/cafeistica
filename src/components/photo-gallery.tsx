import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryPhoto {
  src: string;
  alt: string;
}

/** Galeria de passar para o lado: dedo no celular, setas no computador. */
export function PhotoGallery({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  // Destino do último clique: cliques seguidos contam a partir dele, não do meio da animação.
  const goal = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);

  function updateCurrent() {
    const element = track.current;
    if (element?.clientWidth) setCurrent(Math.round(element.scrollLeft / element.clientWidth));
  }

  function forgetGoal() {
    goal.current = null;
  }

  function step(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const next = ((goal.current ?? current) + direction + photos.length) % photos.length;
    goal.current = next;
    element.scrollTo({ left: next * element.clientWidth });
  }

  return (
    <div className="gallery" role="group" aria-label={`Fotos: ${label}`}>
      <div
        className="gallery-track"
        ref={track}
        onScroll={updateCurrent}
        onPointerDown={forgetGoal}
        onWheel={forgetGoal}
        onKeyDown={forgetGoal}
      >
        {photos.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={900}
            height={720}
            loading="lazy"
          />
        ))}
      </div>
      <button
        type="button"
        className="gallery-arrow gallery-prev"
        aria-label="Foto anterior"
        onClick={() => step(-1)}
      >
        <ChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="gallery-arrow gallery-next"
        aria-label="Próxima foto"
        onClick={() => step(1)}
      >
        <ChevronRight aria-hidden="true" />
      </button>
      <div className="gallery-dots" aria-hidden="true">
        {photos.map((photo, index) => (
          <i key={photo.src} className={index === current ? "is-current" : undefined} />
        ))}
      </div>
    </div>
  );
}
