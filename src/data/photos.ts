export type Portrait = {
  /**
   * Add your own photo to public/assets/ and set its path here,
   * for example "/assets/portrait.jpg". Keep it null to show the initials.
   */
  src: string | null;
  alt: string;
  sizes: string;
  objectPosition: string;
  priority: boolean;
};

export const portrait: Portrait = {
  src: "/assets/portrait.jpg",
  alt: "Portrait of Besufikad Hosiso",
  sizes: "(max-width: 1024px) 80vw, 24rem",
  objectPosition: "50% 22%",
  priority: true,
};
