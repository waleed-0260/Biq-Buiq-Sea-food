export type GalleryFilter = "all" | "grilled" | "fresh-catch" | "ambience" | "group";

export interface GalleryImage {
  id: number;
  category: Exclude<GalleryFilter, "all">;
  caption: string;
  aspect: "square" | "tall" | "wide";
}

export const galleryFilters: { id: GalleryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "grilled", label: "Grilled Seafood" },
  { id: "fresh-catch", label: "Fresh Catch" },
  { id: "ambience", label: "Outdoor Ambience" },
  { id: "group", label: "Group Dining" },
];

export const galleryImages: GalleryImage[] = [
  { id: 1, category: "grilled", caption: "Tiger prawns fresh off the charcoal", aspect: "square" },
  { id: 2, category: "fresh-catch", caption: "Today's lala, ready for the wok", aspect: "tall" },
  { id: 3, category: "ambience", caption: "Tables set under the night sky", aspect: "wide" },
  { id: 4, category: "grilled", caption: "Stingray sambal, banana-leaf grilled", aspect: "square" },
  { id: 5, category: "group", caption: "Friends gathered around the grill", aspect: "square" },
  { id: 6, category: "fresh-catch", caption: "Giant cockles, fresh from the market", aspect: "tall" },
  { id: 7, category: "grilled", caption: "Charcoal smoke rising off the coals", aspect: "wide" },
  { id: 8, category: "ambience", caption: "String lights over plastic chairs", aspect: "square" },
  { id: 9, category: "group", caption: "A table full of shared plates", aspect: "tall" },
  { id: 10, category: "grilled", caption: "Grilled sotong, char-kissed", aspect: "square" },
  { id: 11, category: "fresh-catch", caption: "Bamboo clams on ice", aspect: "square" },
  { id: 12, category: "ambience", caption: "Old Dad tending the flames", aspect: "tall" },
  { id: 13, category: "grilled", caption: "Baby octopus straight off the grill", aspect: "wide" },
  { id: 14, category: "group", caption: "Post-work dinner crowd", aspect: "square" },
  { id: 15, category: "fresh-catch", caption: "Cencaru fish, ready for the coals", aspect: "square" },
  { id: 16, category: "ambience", caption: "Charcoal glow at dusk", aspect: "tall" },
  { id: 17, category: "grilled", caption: "Garlic butter oysters", aspect: "square" },
  { id: 18, category: "group", caption: "Coconut pudding for the table", aspect: "wide" },
];
