import { useEffect, useState } from "react";

export type CharacterProps = {
  /** Path to the character image, e.g. publicAsset("characters/happy.png"). */
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  /** Gentle continuous up/down float. Default true. */
  floating?: boolean;
  /** Subtle idle bounce layered on top of the float. Default false. */
  bounce?: boolean;
  /** Replays a soft pop-in whenever `src` changes (including on mount). Default true. */
  entrance?: boolean;
};

/**
 * Resolves a path under `public/` against Vite's configured base URL, so the
 * asset keeps resolving when the app is deployed under a sub-path, such as
 * GitHub Pages' `https://<user>.github.io/<repo>/`.
 */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL ?? "/";
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

function Character({
  src,
  alt,
  width = 160,
  height = 160,
  className = "",
  floating = true,
  bounce = false,
  entrance = true,
}: CharacterProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const classes = [
    "character-asset",
    floating && "character-asset-float",
    bounce && "character-asset-bounce",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} style={{ width, height }}>
      {failed ? (
        <div className="character-asset-fallback" role="img" aria-label={alt}>
          <span aria-hidden="true">?</span>
        </div>
      ) : (
        <img
          className={
            entrance ? "character-asset-img character-asset-entrance" : "character-asset-img"
          }
          draggable={false}
          key={src}
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default Character;
