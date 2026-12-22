/* eslint-disable @next/next/no-img-element */

type Props = {
  src: string;
  alt?: string;
  // Height divided by width, e.g. 0.5 = twice as wide as it is tall.
  // The image is cropped to fill this shape. Leave it out to show the whole image at its own size.
  aspectRatio?: number;
  // "cover" fills the shape (cropping if needed), "contain" fits the whole image inside it
  fit?: "cover" | "contain";
  position?: string;
};

// Shows an image the same way the old Builder.io site did.
export function Picture({ src, alt = "", aspectRatio, fit = "cover", position = "center" }: Props) {
  return (
    <>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          objectFit: fit,
          objectPosition: position,
          ...(aspectRatio
            ? { position: "absolute", height: "100%", width: "100%", left: 0, top: 0 }
            : {}),
        }}
      />
      {aspectRatio ? (
        <div
          style={{
            width: "100%",
            paddingTop: `${aspectRatio * 100}%`,
            pointerEvents: "none",
            fontSize: 0,
          }}
        />
      ) : null}
    </>
  );
}
