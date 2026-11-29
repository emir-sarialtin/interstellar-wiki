import { Link } from "react-router-dom";
import TiltCard from "./TiltCard";
import { imageUrl } from "../services/api";

// Card for one person, designed as an ID badge of the Endurance mission.
// variant:
//  "astronaut" - cast members: the photo is inside the visor of a space helmet
//  "control"   - crew members: a Mission Control badge on the ground
// number: the crew number printed on the badge
// role:   the character name or the job
function PersonCard({ person, role, variant = "astronaut", number }) {
  const photo = imageUrl(person.profile_path, "w342");
  const isAstronaut = variant === "astronaut";
  const badgeNumber = String(number || person.id % 100).padStart(2, "0");

  return (
    <TiltCard>
      <Link
        to={`/people/${person.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-gradient-to-b from-surface-2 to-surface transition hover:border-accent/60"
      >
        {/* top strip of the badge */}
        <div className="flex items-center justify-between border-b border-line/70 px-3 py-2 text-[10px] tracking-[0.25em] text-muted uppercase">
          <span>{isAstronaut ? "Endurance · Crew" : "Mission Control"}</span>
          <span className="text-accent">#{badgeNumber}</span>
        </div>

        {isAstronaut ? (
          // the helmet: a light shell around a dark gold visor with the photo inside
          <div className="relative px-6 pt-5 pb-2">
            <div className="relative mx-auto aspect-square w-full max-w-40 rounded-full bg-gradient-to-b from-[#e9e5dc] to-[#9a958c] p-[7%] shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#1c1a16] ring-2 ring-[#b8913f]/70">
                {photo ? (
                  <img
                    src={photo}
                    alt={person.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top opacity-85 transition duration-500 group-hover:opacity-100"
                  />
                ) : (
                  <span
                    className="flex h-full items-center justify-center font-display text-4xl text-muted"
                    aria-hidden="true"
                  >
                    {person.name.charAt(0)}
                  </span>
                )}
                {/* gold tint and the reflection on the visor glass, the reflection slides on hover */}
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#c9a24e]/30 via-transparent to-[#3a2a10]/50" />
                <span className="pointer-events-none absolute -inset-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-1/3" />
              </div>
              {/* small lamps on the side of the helmet */}
              <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_6px_2px_rgba(242,166,90,0.7)]" />
              <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_6px_2px_rgba(242,166,90,0.7)]" />
            </div>
          </div>
        ) : (
          // Mission Control: a normal photo with a thin screen frame
          <div className="relative mx-3 mt-3 aspect-[4/5] overflow-hidden rounded-md border border-ice/20 bg-surface-2">
            {photo ? (
              <img
                src={photo}
                alt={person.name}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            ) : (
              <span
                className="flex h-full items-center justify-center font-display text-4xl text-muted"
                aria-hidden="true"
              >
                {person.name.charAt(0)}
              </span>
            )}
            <span className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_3px,rgba(0,0,0,0.18)_3px_4px)]" />
          </div>
        )}

        <div className="mt-auto p-4 text-center">
          <h3 className="font-display text-base leading-tight font-medium">{person.name}</h3>
          {role && <p className="mt-1 text-xs tracking-wide text-accent-soft">{isAstronaut ? `as ${role}` : role}</p>}
        </div>
      </Link>
    </TiltCard>
  );
}

export default PersonCard;
