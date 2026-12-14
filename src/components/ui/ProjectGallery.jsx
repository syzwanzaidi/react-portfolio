import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

const ARROW_CLASS =
  "rounded-full border border-neutral-700 p-3 text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white";

export const ProjectGallery = ({ title, images }) => {
  const [active, setActive] = useState(0);
  const dialogRef = useRef(null);

  if (!images?.length) return null;

  const current = images[active];
  const step = (delta) => setActive((prev) => (prev + delta + images.length) % images.length);
  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <div className="border-b border-neutral-800 bg-neutral-950">
      <button
        type="button"
        onClick={() => dialogRef.current.showModal()}
        aria-label={`Enlarge: ${title}, ${current.caption}`}
        className="block aspect-video w-full cursor-zoom-in"
      >
        <img
          src={current.src}
          alt={`${title}: ${current.caption}`}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </button>

      <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${image.caption}`}
            aria-current={index === active}
            className={`h-10 w-16 shrink-0 overflow-hidden rounded border transition ${
              index === active ? "border-cyan-500" : "border-neutral-800 opacity-50 hover:opacity-100"
            }`}
          >
            <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
        aria-label={`${title} screenshots`}
        className="w-[min(72rem,94vw)] rounded-2xl border border-neutral-800 bg-neutral-950 p-0 text-neutral-300 backdrop:bg-black/85"
      >
        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm">
              {current.caption} ({active + 1}/{images.length})
            </p>
            <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close" className={ARROW_CLASS}>
              <FaTimes />
            </button>
          </div>
          <img src={current.src} alt={`${title}: ${current.caption}`} loading="lazy" className="h-[70vh] w-full object-contain" />
          {images.length > 1 && (
            <div className="flex justify-center gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className={ARROW_CLASS}>
                <FaChevronLeft />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className={ARROW_CLASS}>
                <FaChevronRight />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
};
