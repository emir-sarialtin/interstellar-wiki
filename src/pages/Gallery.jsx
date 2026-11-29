import { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";
import { getInterstellarImages, imageUrl } from "../services/api";
import PageHeader from "../components/PageHeader";
import { sceneImage } from "../utils/scenes";
import FilterSelect from "../components/FilterSelect";
import LoadMore from "../components/LoadMore";
import { ErrorMessage, Loading } from "../components/StatusMessage";

const PAGE_SIZE = 9;

const KIND_OPTIONS = [
  { value: "backdrops", label: "Film stills" },
  { value: "posters", label: "Posters" },
];

// Big view of one image. Closes with the button, a click outside, or the Escape key.
function Lightbox({ image, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-space/95 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      <img
        src={imageUrl(image.file_path, "original")}
        alt="Interstellar still in full size"
        className="max-h-[85vh] max-w-full rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 rounded-md border border-line bg-surface px-4 py-2 text-sm"
      >
        Close
      </button>
    </div>
  );
}

function Gallery() {
  const { data, loading, error, retry } = useFetch(getInterstellarImages);
  const [kind, setKind] = useState("backdrops");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);

  const images = data ? data[kind] : [];

  function handleKindChange(value) {
    setKind(value);
    setVisible(PAGE_SIZE);
  }

  return (
    <>
      <PageHeader
        planet="Mann"
        title="Frozen Frames"
        description="Everything on Mann's planet is frozen, including these moments from the film. Click a frame to open it in full size."
        image={sceneImage("mann")}
        effect="snow"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={retry} />}

        {data && (
          <>
            <FilterSelect label="Show" value={kind} onChange={handleKindChange} options={KIND_OPTIONS} />

            <ul
              className={`mt-8 grid gap-4 ${kind === "posters" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {images.slice(0, visible).map((image) => (
                <li key={image.file_path}>
                  <button
                    type="button"
                    onClick={() => setSelected(image)}
                    className="group block w-full overflow-hidden rounded-lg border border-ice/20 bg-surface-2"
                  >
                    <img
                      src={imageUrl(image.file_path, "w780")}
                      alt="A frame from Interstellar"
                      loading="lazy"
                      className="w-full object-cover opacity-80 saturate-50 transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:saturate-100"
                    />
                  </button>
                </li>
              ))}
            </ul>

            <LoadMore shown={visible} total={images.length} onClick={() => setVisible(visible + PAGE_SIZE)} />
          </>
        )}
      </section>

      {selected && <Lightbox image={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

export default Gallery;
