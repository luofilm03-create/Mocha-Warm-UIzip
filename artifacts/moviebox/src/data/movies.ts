export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
  posterUrl: string;
  language: string;
  isBookmarked: boolean;
}

export interface HeroSlide {
  id: number;
  title: string;
  year: number;
  genres: string[];
  backdropUrl: string;
  overview: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "The Last Horizon",
    year: 2024,
    genres: ["Action", "Sci-Fi", "Adventure"],
    backdropUrl: "",
    overview: "In a distant future, humanity's last hope rests on a daring mission beyond the edge of known space."
  },
  {
    id: 2,
    title: "Echoes of Tomorrow",
    year: 2024,
    genres: ["Drama", "Mystery", "Thriller"],
    backdropUrl: "",
    overview: "A detective uncovers a conspiracy that spans decades, threatening the fabric of reality itself."
  },
  {
    id: 3,
    title: "Midnight Chronicles",
    year: 2023,
    genres: ["Fantasy", "Adventure"],
    backdropUrl: "",
    overview: "An ancient prophecy awakens, and a young hero must master forgotten magic to save their realm."
  },
  {
    id: 4,
    title: "Beyond the Veil",
    year: 2024,
    genres: ["Horror", "Mystery"],
    backdropUrl: "",
    overview: "Strange occurrences in a small town lead to the discovery of a parallel dimension filled with dark secrets."
  },
  {
    id: 5,
    title: "Stellar Odyssey",
    year: 2023,
    genres: ["Sci-Fi", "Adventure"],
    backdropUrl: "",
    overview: "A crew of explorers ventures into uncharted space, discovering wonders and dangers beyond imagination."
  },
  {
    id: 6,
    title: "The Crimson Throne",
    year: 2024,
    genres: ["Fantasy", "Drama", "War"],
    backdropUrl: "",
    overview: "Rival kingdoms clash in an epic struggle for power, where loyalty is tested and heroes are forged."
  },
  {
    id: 7,
    title: "Silent Waters",
    year: 2023,
    genres: ["Thriller", "Drama"],
    backdropUrl: "",
    overview: "A coastal town harbors dark secrets beneath its tranquil surface, waiting to be unveiled."
  },
  {
    id: 8,
    title: "Rise of the Phoenix",
    year: 2024,
    genres: ["Action", "Fantasy"],
    backdropUrl: "",
    overview: "From the ashes of defeat, a legendary warrior returns to reclaim their destiny and unite a fractured world."
  }
];

export const popularMovies: Movie[] = [
  {
    id: 101,
    title: "Quantum Break",
    year: 2024,
    genre: "Sci-Fi",
    posterUrl: "https://picsum.photos/seed/quantum-break/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 102,
    title: "The Northern Light",
    year: 2023,
    genre: "Drama",
    posterUrl: "https://picsum.photos/seed/northern-light/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 103,
    title: "Shadow Protocol",
    year: 2024,
    genre: "Action",
    posterUrl: "https://picsum.photos/seed/shadow-protocol/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 104,
    title: "Eternal Summer",
    year: 2023,
    genre: "Romance",
    posterUrl: "https://picsum.photos/seed/eternal-summer/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 105,
    title: "The Architect",
    year: 2024,
    genre: "Thriller",
    posterUrl: "https://picsum.photos/seed/the-architect/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 106,
    title: "Neon Nights",
    year: 2023,
    genre: "Crime",
    posterUrl: "https://picsum.photos/seed/neon-nights/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 107,
    title: "Wilderness",
    year: 2024,
    genre: "Adventure",
    posterUrl: "https://picsum.photos/seed/wilderness/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 108,
    title: "The Glass House",
    year: 2023,
    genre: "Mystery",
    posterUrl: "https://picsum.photos/seed/glass-house/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 109,
    title: "Velocity",
    year: 2024,
    genre: "Action",
    posterUrl: "https://picsum.photos/seed/velocity/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 110,
    title: "Lost Frequencies",
    year: 2023,
    genre: "Sci-Fi",
    posterUrl: "https://picsum.photos/seed/lost-frequencies/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 111,
    title: "The Wanderer",
    year: 2024,
    genre: "Western",
    posterUrl: "https://picsum.photos/seed/wanderer/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 112,
    title: "Deep Blue",
    year: 2023,
    genre: "Adventure",
    posterUrl: "https://picsum.photos/seed/deep-blue/200/300",
    language: "English",
    isBookmarked: false
  }
];

export const popularSeries: Movie[] = [
  {
    id: 201,
    title: "Crown of Thorns",
    year: 2024,
    genre: "Drama",
    posterUrl: "https://picsum.photos/seed/crown-thorns/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 202,
    title: "Night Shift",
    year: 2023,
    genre: "Crime",
    posterUrl: "https://picsum.photos/seed/night-shift/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 203,
    title: "The Institute",
    year: 2024,
    genre: "Sci-Fi",
    posterUrl: "https://picsum.photos/seed/institute/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 204,
    title: "Heartland",
    year: 2023,
    genre: "Family",
    posterUrl: "https://picsum.photos/seed/heartland/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 205,
    title: "Dark Matter",
    year: 2024,
    genre: "Sci-Fi",
    posterUrl: "https://picsum.photos/seed/dark-matter/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 206,
    title: "The Survivors",
    year: 2023,
    genre: "Drama",
    posterUrl: "https://picsum.photos/seed/survivors/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 207,
    title: "Code Red",
    year: 2024,
    genre: "Action",
    posterUrl: "https://picsum.photos/seed/code-red/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 208,
    title: "Whispers",
    year: 2023,
    genre: "Horror",
    posterUrl: "https://picsum.photos/seed/whispers/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 209,
    title: "The Detectives",
    year: 2024,
    genre: "Crime",
    posterUrl: "https://picsum.photos/seed/detectives/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 210,
    title: "Broken Compass",
    year: 2023,
    genre: "Adventure",
    posterUrl: "https://picsum.photos/seed/broken-compass/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 211,
    title: "Empire",
    year: 2024,
    genre: "Drama",
    posterUrl: "https://picsum.photos/seed/empire/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 212,
    title: "The Void",
    year: 2023,
    genre: "Sci-Fi",
    posterUrl: "https://picsum.photos/seed/void/200/300",
    language: "English",
    isBookmarked: false
  }
];

export const sitcoms: Movie[] = [
  {
    id: 301,
    title: "Coffee Break",
    year: 2024,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/coffee-break/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 302,
    title: "The Neighbors",
    year: 2023,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/neighbors/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 303,
    title: "Downtown",
    year: 2024,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/downtown/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 304,
    title: "Family Matters",
    year: 2023,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/family-matters/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 305,
    title: "The Office Life",
    year: 2024,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/office-life/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 306,
    title: "Brooklyn Heights",
    year: 2023,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/brooklyn-heights/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 307,
    title: "The Roommates",
    year: 2024,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/roommates/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 308,
    title: "Park Avenue",
    year: 2023,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/park-avenue/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 309,
    title: "The Breakfast Club",
    year: 2024,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/breakfast-club/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 310,
    title: "Late Night Laughs",
    year: 2023,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/late-night/200/300",
    language: "English",
    isBookmarked: false
  },
  {
    id: 311,
    title: "The Apartment",
    year: 2024,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/apartment/200/300",
    language: "English",
    isBookmarked: true
  },
  {
    id: 312,
    title: "Happy Hour",
    year: 2023,
    genre: "Comedy",
    posterUrl: "https://picsum.photos/seed/happy-hour/200/300",
    language: "English",
    isBookmarked: false
  }
];
