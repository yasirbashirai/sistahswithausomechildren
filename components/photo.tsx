import Image from "next/image";

/**
 * Photography frame. Real SWAC photos from the client's own site live in /public/images.
 * Styles: cover photo, or a transparent cutout layered over paper.
 */
export type PhotoName =
  | "community-hug"
  | "family"
  | "family-sky"
  | "members-duo"
  | "members-duo-alt"
  | "simone-portrait"
  | "simone-full"
  | "kids-group"
  | "kids-park"
  | "booth"
  | "booth-2"
  | "community-outdoor"
  | "community-hug-2"
  | "award-nominee"
  | "swac-banner"
  | "community-hug-night"
  | "community-hug-maroon"
  | "family-blush"
  | "family-cream"
  | "members-duo-blush"
  | "members-duo-alt-cream"
  | "kids-group-blush"
  | "community-hug-2-blush"
  | "community-hug-2-cream"
  | "award-nominee-blush"
  | "luncheon-duo"
  | "event-trio"
  | "gift-gown"
  | "group-steps"
  | "group-tees"
  | "duo-celebrate"
  | "resource-table"
  | "resource-table-2"
  | "banner-table"
  | "selfie-duo"
  | "sistahs-outdoors"
  | "group-celebration"
  | "speaker"
  | "backdrop-duo"
  | "community-gowns"
  | "kids-trio"
  | "seven-women-portrait"
  | "swac-member"
  | "heart-to-heart-flyer"
  | "you-are-amazing"
  | "our-vote"
  | "thanksgiving"
  | "giving-tuesday"
  | "award-nominee-card"
  | "harlem-zen"
  | "sold-realty"
  | "mercedes-benz-stadium"
  | "majestic-designs"
  | "atlanta-police"
  | "edgefield-baptist"
  | "sbtb";

export const photoAlt: Record<PhotoName, string> = {
  "community-hug": "SWAC mothers embracing in a huddle at a community gathering",
  family: "A SWAC mother smiling with her two sons",
  "family-sky": "A SWAC mother and her two sons outdoors against a blue sky",
  "members-duo": "Two SWAC members in branded tees with their arms raised",
  "members-duo-alt": "Two SWAC members celebrating together in branded tees",
  "simone-portrait": "Simone Smith-Gillette, Co-Founder and CEO of SWAC",
  "simone-full": "Simone Smith-Gillette standing in a SWAC tee",
  "kids-group": "Three children at a SWAC family event",
  "kids-park": "SWAC children together at a park event",
  booth: "SWAC volunteers at a community resource booth",
  "booth-2": "SWAC team hosting a resource table",
  "community-outdoor": "SWAC mothers embracing at an outdoor event",
  "community-hug-2": "SWAC families gathered in a group hug",
  "award-nominee": "Being the Change Awards community impact nominee",
  "swac-banner": "Sistahs With Ausome Children community banner",
  "community-hug-night": "SWAC mothers embracing in a huddle",
  "community-hug-maroon": "SWAC mothers embracing in a huddle",
  "family-blush": "A SWAC mother smiling with her two sons",
  "family-cream": "A SWAC mother smiling with her two sons",
  "members-duo-blush": "Two SWAC members in branded tees with their arms raised",
  "members-duo-alt-cream": "Two SWAC members celebrating together",
  "kids-group-blush": "Three children at a SWAC family event",
  "community-hug-2-blush": "SWAC families gathered in a group hug",
  "community-hug-2-cream": "SWAC families gathered in a group hug",
  "award-nominee-blush": "Being the Change Awards community impact nominee",
  "luncheon-duo": "Two SWAC mothers in pink gowns at a community celebration",
  "event-trio": "Three SWAC women smiling together at a community event",
  "gift-gown": "A SWAC mother in a gold gown holding a gift bag outdoors",
  "group-steps": "SWAC families gathered on the steps for a group photo",
  "group-tees": "SWAC members in matching tees cheering at a resource event",
  "duo-celebrate": "Two SWAC members in branded tees with their arms raised",
  "resource-table": "SWAC volunteers at a resource table with snacks and activities",
  "resource-table-2": "SWAC team welcoming families at a community resource table",
  "banner-table": "Two SWAC members at a table with the SWAC banner",
  "selfie-duo": "Two SWAC mothers smiling together for a selfie",
  "sistahs-outdoors": "A large group of SWAC mothers gathered outdoors",
  "group-celebration": "SWAC mothers dressed up together at a community celebration",
  speaker: "A SWAC mother speaking into a microphone at an event",
  "backdrop-duo": "Two SWAC mothers posing in front of a decorated event backdrop",
  "community-gowns": "SWAC mothers in gowns at a community gala",
  "kids-trio": "Three children at a SWAC family event",
  "seven-women-portrait": "Seven SWAC women smiling together in a studio portrait",
  "swac-member": "A SWAC member wearing a branded tee",
  "heart-to-heart-flyer": "SWAC Virtual Connect Heart-to-Heart event flyer",
  "you-are-amazing": "Sis, you are doing an amazing job quote graphic",
  "our-vote": "Our Vote, Our Voice, Our Children's Future graphic",
  thanksgiving: "SWAC Thanksgiving community graphic",
  "giving-tuesday": "SWAC Giving Tuesday fundraiser graphic",
  "award-nominee-card": "Being the Change Awards community impact nominee graphic",
  "harlem-zen": "Harlem Zen logo",
  "sold-realty": "Sold Realty Co. logo",
  "mercedes-benz-stadium": "Mercedes-Benz Stadium logo",
  "majestic-designs": "Majestic Designs logo",
  "atlanta-police": "Atlanta Police Department badge",
  "edgefield-baptist": "Edgefield Baptist Church logo",
  sbtb: "SBTB logo",
};

const ratios = { square: "aspect-square", portrait: "aspect-[4/5]", tall: "aspect-[3/4]", landscape: "aspect-[4/3]", wide: "aspect-[16/9]", auto: "" } as const;
const shapes = {
  arch: "rounded-[999px_999px_2rem_2rem]",
  soft: "rounded-[2rem]",
  petal: "rounded-[9rem_1rem_9rem_1rem]",
  leaf: "rounded-[1rem_9rem_1rem_9rem]",
  none: "",
} as const;

export function Photo({
  name,
  ratio = "landscape",
  shape = "soft",
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  caption,
  captionOutside = false,
  align = "center",
}: {
  name: PhotoName;
  ratio?: keyof typeof ratios;
  shape?: keyof typeof shapes;
  className?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
  captionOutside?: boolean;
  align?: "center" | "top" | "bottom";
}) {
  const position = { center: "object-center", top: "object-top", bottom: "object-bottom" }[align];
  const frame = (
    <figure className={`group relative overflow-hidden bg-cream ${ratios[ratio]} ${shapes[shape]} ${captionOutside ? "" : className}`}>
      <Image
        src={`/images/${name}.webp`}
        alt={photoAlt[name]}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${position} transition-transform duration-[1.6s] ease-out group-hover:scale-[1.05]`}
      />
      {caption && !captionOutside && (
        <figcaption className="absolute inset-x-4 bottom-4 rounded-full bg-ivory/90 px-4 py-2 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-maroon shadow-sm backdrop-blur-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );

  if (caption && captionOutside) {
    return (
      <div className={className}>
        {frame}
        <figcaption className="mt-4 flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-brown-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-rose" />
          {caption}
        </figcaption>
      </div>
    );
  }

  return frame;
}

/**
 * Transparent cutout layered over a soft paper panel (no background removal needed at build).
 */
export function Cutout({
  name,
  className = "",
  panel = "blush",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority = false,
  float = false,
}: {
  name: PhotoName;
  className?: string;
  panel?: "blush" | "cream" | "night" | "none";
  sizes?: string;
  priority?: boolean;
  float?: boolean;
}) {
  const bg = { blush: "bg-gradient-to-br from-blush to-blush-2", cream: "bg-cream", night: "bg-night", none: "" }[panel];
  const img = `/images/${name}.webp`;
  // Dimensions come from the optimized files; next/image fills the box.
  return (
    <div className={`relative flex items-end justify-center overflow-hidden ${bg} ${className}`}>
      <Image
        src={img}
        alt={photoAlt[name]}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-contain object-bottom ${float ? "animate-float" : ""}`}
      />
    </div>
  );
}

/**
 * Announcement / social graphic shown whole, never cropped (flyers, quote cards).
 */
export function Graphic({
  name,
  ratio = "square",
  panel = "cream",
  className = "",
  sizes = "(min-width: 1024px) 30vw, 90vw",
  caption,
}: {
  name: PhotoName;
  ratio?: keyof typeof ratios;
  panel?: "cream" | "blush" | "ivory";
  className?: string;
  sizes?: string;
  caption?: string;
}) {
  const bg = { cream: "bg-cream", blush: "bg-blush", ivory: "bg-ivory" }[panel];
  return (
    <figure className={`relative overflow-hidden rounded-[1.5rem] ${bg} ${ratios[ratio]} ${className}`}>
      <Image src={`/images/${name}.webp`} alt={photoAlt[name]} fill sizes={sizes} className="object-contain p-3" />
      {caption && (
        <figcaption className="absolute inset-x-4 bottom-4 rounded-full bg-ivory/90 px-4 py-2 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-maroon shadow-sm backdrop-blur-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Partner / sponsor logo on a white tile so the source artwork blends cleanly.
 */
export function Logo({ name, className = "" }: { name: PhotoName; className?: string }) {
  return (
    <div className={`relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-white ${className}`}>
      <Image src={`/images/${name}.webp`} alt={photoAlt[name]} fill sizes="200px" className="object-contain p-5" />
    </div>
  );
}
