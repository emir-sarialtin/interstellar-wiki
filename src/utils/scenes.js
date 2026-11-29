// Scenes from the film used as backgrounds. The images come from TMDB.
// Each value is the image path on TMDB (the part after /t/p/<size>).
import { imageUrl } from "../services/api";

const SCENE_PATHS = {
  earth: "/ofAogNhBMaDGprXYefRHDfOWYcu.jpg",
  miller: "/vaS6A1pRuxjbtr5G4oeeVN5ocdh.jpg",
  mann: "/yPYkmHjsscV6ueiOEI7aWg9ODQI.jpg",
  edmunds: "/xnAdZe8wg9aeRSxcJksPlGk68cL.jpg",
  endurance: "/jFLXfTCS0p1DYH2p1Ht2cStKYt8.jpg",
  tesseract: "/Ab9eQH5O3VCTQjJsQghxjYOkfMp.jpg",
};

// Returns the full image URL of a scene, or null if no scene was chosen
export function sceneImage(name, size = "original") {
  return imageUrl(SCENE_PATHS[name], size);
}
