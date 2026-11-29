import { useEffect, useRef, useState } from "react";
import useFetch from "../hooks/useFetch";
import { getInterstellarImages, imageUrl } from "../services/api";
import PageHeader from "../components/PageHeader";
import ParticleLayer from "../components/ParticleLayer";
import { sceneImage } from "../utils/scenes";
import FilterSelect from "../components/FilterSelect";
import { ErrorMessage, Loading } from "../components/StatusMessage";

const MAX_FRAMES = 20; // how many frames are placed in the ice
const GAP = 900; // distance between two frames (in px of 3D space)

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

// Position of one frame in the 3D space.
// Frames are placed left and right of the path, one behind the other.
function framePlace(index) {
  const side = index % 2 === 0 ? -1 : 1;
  return {
    x: side * (16 + ((index * 7) % 9)), // in vw
    y: ((index * 13) % 14) - 7, // in vh
    tilt: side * -12, // frames turn a little towards the path
  };
}

// The gallery: we fly through Mann's frozen world and the frames come towards us while scrolling
function Gallery() {
  const { data, loading, error, retry } = useFetch(getInterstellarImages);
  const [kind, setKind] = useState("backdrops");
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(0); // 0 = start of the gallery, 1 = end
  const trackRef = useRef(null);

  const images = data ? data[kind].slice(0, MAX_FRAMES) : [];

  // Turn the scroll position inside the tall "track" into a number from 0 to 1
  useEffect(() => {
    function handleScroll() {
      if (!trackRef.current) return;
      const box = trackRef.current.getBoundingClientRect();
      const scrollable = box.height - window.innerHeight;
      const value = Math.min(Math.max(-box.top / scrollable, 0), 1);
      setProgress(value);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [data, kind]);

  // how far the camera has moved into the ice
  const cameraZ = progress * Math.max(images.length - 1, 0) * GAP;
  const currentFrame = Math.min(images.length, Math.round(cameraZ / GAP) + 1);

  return (
    <>
      <PageHeader
        planet="Mann"
        title="Frozen Frames"
        description="Everything on Mann's planet is frozen, including these moments from the film. Scroll to walk into the ice and the frames will come to you. Click a frame to open it."
        image={sceneImage("mann")}
        effect="snow"
      />

      {loading && <Loading />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {data && (
        // the track is very tall; the scene inside it stays on screen (sticky) while we scroll
        <section ref={trackRef} style={{ height: `${images.length * 60 + 100}vh` }} className="relative">
          <div className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-[#0d1116] via-[#1a232b] to-[#0d1116]">
            {/* the frames in 3D */}
            <div className="absolute inset-0 [perspective:1000px]">
              {images.map((image, index) => {
                const place = framePlace(index);
                const z = cameraZ - index * GAP; // negative = in front of us, far away
                // far frames are faded and blurred (like fog), frames that passed us fade out
                let opacity = 1;
                if (z < -2600) opacity = 0;
                else if (z < -1200) opacity = (z + 2600) / 1400;
                if (z > 250) opacity = Math.max(0, 1 - (z - 250) / 350);
                const blur = z < 0 ? Math.min(6, -z / 450) : 0;

                return (
                  <button
                    key={image.file_path}
                    type="button"
                    onClick={() => setSelected(image)}
                    className={`group absolute top-1/2 left-1/2 overflow-hidden rounded-md border border-ice/30 shadow-[0_0_60px_rgba(185,215,234,0.15)] ${
                      kind === "posters" ? "w-[22vw] min-w-40" : "w-[36vw] min-w-64"
                    }`}
                    style={{
                      transform: `translate(-50%, -50%) translate3d(${place.x}vw, ${place.y}vh, ${z}px) rotateY(${place.tilt}deg)`,
                      opacity,
                      filter: `blur(${blur}px)`,
                      pointerEvents: opacity > 0.3 ? "auto" : "none",
                    }}
                    aria-label={`Open frame ${index + 1}`}
                    tabIndex={opacity > 0.3 ? 0 : -1}
                  >
                    <img
                      src={imageUrl(image.file_path, "w780")}
                      alt=""
                      loading="lazy"
                      className="block w-full saturate-50 transition duration-500 group-hover:saturate-100"
                    />
                    {/* a cold layer of frost on the picture */}
                    <span className="absolute inset-0 bg-gradient-to-t from-ice/25 to-transparent transition group-hover:opacity-0" />
                  </button>
                );
              })}
            </div>

            {/* snow and fog in front of the frames */}
            <ParticleLayer type="snow" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,13,18,0.75)_100%)]" />

            {/* controls */}
            <div className="absolute top-20 left-4 z-10 sm:left-8">
              <FilterSelect
                label="Show"
                value={kind}
                onChange={(value) => {
                  setKind(value);
                  window.scrollTo({ top: trackRef.current.offsetTop, behavior: "smooth" });
                }}
                options={KIND_OPTIONS}
              />
            </div>
            <div className="absolute right-4 bottom-6 z-10 rounded-md bg-space/70 px-3 py-2 text-sm text-ice backdrop-blur sm:right-8">
              Frame {currentFrame} / {images.length}
            </div>
            {progress < 0.02 && (
              <p className="float-down absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-sm text-ice">
                Scroll to walk into the ice ↓
              </p>
            )}
          </div>
        </section>
      )}

      {selected && <Lightbox image={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

export default Gallery;
