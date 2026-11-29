import { Link } from "react-router-dom";
import TiltCard from "./TiltCard";
import { imageUrl } from "../services/api";

// Card for one cast or crew member. "role" is the character name or the job.
function PersonCard({ person, role }) {
  const photo = imageUrl(person.profile_path, "w342");

  return (
    <TiltCard>
      <Link
        to={`/people/${person.id}`}
        className="group block overflow-hidden rounded-lg border border-line bg-surface h-full transition hover:border-accent/60"
      >
        <div className="aspect-[2/3] overflow-hidden bg-surface-2">
          {photo ? (
            <img
              src={photo}
              alt={person.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center font-display text-4xl text-muted"
              aria-hidden="true"
            >
              {person.name.charAt(0)}
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-display text-lg leading-tight font-medium">{person.name}</h3>
          {role && <p className="mt-1 text-sm text-muted">{role}</p>}
        </div>
      </Link>
    </TiltCard>
  );
}

export default PersonCard;
