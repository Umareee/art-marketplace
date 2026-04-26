export interface Artist {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  location: string;
  specialty: string;
  followers: number;
  sales: number;
  verified: boolean;
  joinedYear: number;
}

export interface Artwork {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  image: string;
  price: number;
  originalPrice?: number;
  medium: string;
  style: string;
  dimensions: string;
  year: number;
  description: string;
  tags: string[];
  category: string;
  inStock: boolean;
  edition?: string;
  likes: number;
  views: number;
  featured?: boolean;
}

export const artists: Artist[] = [
  {
    id: "artist-1",
    name: "Amna Imran",
    bio: "Miss Amna Imran Malik is a gifted young artist who transforms her emotions into art that resonates deeply with her audience. Guided by her sensitivity and her unique ability to romanticize life, she creates paintings that capture both beauty and meaning.",
    avatar: "/avatars/artist-1.jpg",
    location: "Islamabad, Pakistan",
    specialty: "Oil Paintings",
    followers: 12400,
    sales: 234,
    verified: true,
    joinedYear: 2019,
  },
  {
    id: "artist-2",
    name: "Sulaiman Orakzai",
    bio: "Sulaiman Yousaf Orakzai is a talented up and coming artist from the slums of Peshawar who developed the latest fine art techniques that artists like Leonardo Davinci used throughout their lives. His main focus in life is to capture the very essence of life that his late son Glob lived.",
    avatar: "/avatars/artist-suli.png",
    location: "Peshawar, Pakistan",
    specialty: "Digital Art & Illustration",
    followers: 28900,
    sales: 512,
    verified: true,
    joinedYear: 2020,
  },
  {
    id: "artist-3",
    name: "Fatima Afzal Khan",
    bio: "A classically trained painter from Charsadda, Fatima spent five years mastering Renaissance techniques before developing her signature style — intimate portraits that blend old-world mastery with contemporary emotional depth.",
    avatar: "/avatars/artist-fatima.jpg",
    location: "Charsadda, KPK, Pakistan",
    specialty: "Portrait & Figure Painting",
    followers: 9800,
    sales: 178,
    verified: true,
    joinedYear: 2018,
  },
  {
    id: "artist-4",
    name: "Ahmad Dawood",
    bio: "Ahmad is a sculptor and mixed-media artist working primarily with play-doh, cheese, and reclaimed materials. His minimalist forms interrogate the relationship between unnatural material and human mis-intention. His sculptures have surprisingly been installed in public spaces across Razi Hostel and Amna Hostel.",
    avatar: "/avatars/artist-david.jpg",
    location: "Faisalabad, Pakistan",
    specialty: "Sculpture & Mixed Media",
    followers: 7200,
    sales: 89,
    verified: true,
    joinedYear: 2021,
  },
  {
    id: "artist-5",
    name: "Nasar Chaudhary",
    bio: "Nasar is a Sialkot-based watercolorist and printmaker whose luminous works celebrate the landscapes and people of West Africa. His distinctive use of vibrant color and fluid technique has made him one of the most sought-after emerging artists in contemporary art circles.",
    avatar: "/avatars/artist-nasar.jpg",
    location: "Sialkot, Pakistan",
    specialty: "Watercolor & Printmaking",
    followers: 15600,
    sales: 301,
    verified: false,
    joinedYear: 2022,
  },
  {
    id: "artist-6",
    name: "Sohaib Shah",
    bio: "Sohaib Shah is an Emirati-Pakistani artist, pioneer of \"Vibrational Realism,\" a technique where he screams at buckets of paint until they organize themselves into a masterpiece. He famously applies color using a stylus taped to a high-speed ceiling fan to achieve what he calls \"randomized perfection.\" His current collection features seventeen blank canvases that he insists are actually hyper-realistic portraits of the wind.",
    avatar: "/avatars/artist-king.jpg",
    location: "Expo City, Dubai, UAE",
    specialty: "Street Art & Muralism",
    followers: 31200,
    sales: 445,
    verified: true,
    joinedYear: 2017,
  },
];

export const artworks: Artwork[] = [
  {
    id: "art-1",
    title: "Oceanic Reverie",
    artistId: "artist-1",
    artistName: "Amna Imran",
    image: "/artworks/abstract-blue-gold.png",
    price: 2400,
    medium: "Oil on Canvas",
    style: "Abstract Expressionism",
    dimensions: "120 × 150 cm",
    year: 2024,
    description:
      "A sweeping exploration of oceanic depth and golden light, this large-format canvas captures the raw energy of water meeting sunlight. Amna's signature impasto technique builds layers of texture that catch the light, creating a work that breathes and shifts as you move around it.",
    tags: ["abstract", "ocean", "gold", "blue", "large-format"],
    category: "Painting",
    inStock: true,
    likes: 847,
    views: 4230,
    featured: true,
  },
  {
    id: "art-2",
    title: "The Eternal Gaze",
    artistId: "artist-3",
    artistName: "Fatima Afzal Khan",
    image: "/artworks/portrait-renaissance.png",
    price: 3800,
    medium: "Oil on Panel",
    style: "Figurative / Portrait",
    dimensions: "60 × 80 cm",
    year: 2023,
    description:
      "Executed in the manner of the great Flemish masters, this intimate portrait captures a moment of quiet introspection. The careful layering of glazes achieves a luminosity that seems to emanate from within the canvas itself.",
    tags: ["portrait", "renaissance", "classical", "oil", "figurative"],
    category: "Painting",
    inStock: true,
    likes: 1204,
    views: 6800,
    featured: true,
  },
  {
    id: "art-3",
    title: "Bauhaus No. 7",
    artistId: "artist-1",
    artistName: "Amna Imran",
    image: "/artworks/geometric-minimal.png",
    price: 780,
    originalPrice: 950,
    medium: "Giclée Print",
    style: "Geometric / Minimalist",
    dimensions: "50 × 70 cm",
    year: 2024,
    description:
      "Part of Amna's Bauhaus-inspired series, this limited-edition print explores the tension between geometric form and negative space. The precise composition creates a visual rhythm that is both calming and energising.",
    tags: ["geometric", "minimal", "bauhaus", "print", "navy", "coral"],
    category: "Print",
    inStock: true,
    edition: "Limited Edition 1/50",
    likes: 623,
    views: 2940,
  },
  {
    id: "art-4",
    title: "Highland Mist",
    artistId: "artist-5",
    artistName: "Nasar Chaudhary",
    image: "/artworks/watercolor-landscape.png",
    price: 1150,
    medium: "Watercolor on Paper",
    style: "Landscape",
    dimensions: "40 × 50 cm",
    year: 2024,
    description:
      "A masterclass in luminosity and restraint, this watercolor landscape dissolves mountains into mist with extraordinary delicacy. The controlled bleeds and granulation effects are hallmarks of Nasar's technically accomplished approach.",
    tags: ["landscape", "watercolor", "mountains", "sunrise", "nature"],
    category: "Painting",
    inStock: true,
    likes: 512,
    views: 2100,
    featured: true,
  },
  {
    id: "art-5",
    title: "Neo Tokyo 2099",
    artistId: "artist-2",
    artistName: "Sulaiman Orakzai",
    image: "/artworks/digital-cyberpunk.png",
    price: 650,
    medium: "Digital Print on Archival Paper",
    style: "Digital / Cyberpunk",
    dimensions: "60 × 60 cm",
    year: 2025,
    description:
      "Sulaiman's most celebrated work reimagines Tokyo as a rain-soaked neon labyrinth where technology and humanity collide. The extraordinary detail rewards prolonged study — every window a story, every puddle a universe.",
    tags: ["digital", "cyberpunk", "neon", "cityscape", "futuristic", "tokyo"],
    category: "Digital Art",
    inStock: true,
    edition: "Open Edition",
    likes: 2341,
    views: 11200,
    featured: true,
  },
  {
    id: "art-6",
    title: "Elysian Flow",
    artistId: "artist-4",
    artistName: "Ahmad Dawood",
    image: "/artworks/sculpture-marble.png",
    price: 8500,
    medium: "White Carrara Marble",
    style: "Contemporary Sculpture",
    dimensions: "75 × 40 × 35 cm",
    year: 2023,
    description:
      "Carved from a single block of Carrara marble, Elysian Flow is a meditation on the paradox of permanence and motion. The fluid, interlocking forms seem impossible given the material's rigidity, a testament to Ahmad's extraordinary mastery.",
    tags: ["sculpture", "marble", "abstract", "contemporary", "3D"],
    category: "Sculpture",
    inStock: true,
    likes: 934,
    views: 5600,
  },
  {
    id: "art-7",
    title: "Garden of Hours",
    artistId: "artist-5",
    artistName: "Nasar Chaudhary",
    image: "/artworks/impressionist-flowers.png",
    price: 1890,
    medium: "Oil on Canvas",
    style: "Post-Impressionism",
    dimensions: "80 × 80 cm",
    year: 2024,
    description:
      "A joyful explosion of colour and light, this floral study channels the spirit of Monet while asserting a distinctly contemporary voice. The loose, gestural mark-making creates a sense of perpetual bloom.",
    tags: ["flowers", "impressionist", "floral", "oil", "colorful", "garden"],
    category: "Painting",
    inStock: true,
    likes: 1876,
    views: 8900,
    featured: true,
  },
  {
    id: "art-8",
    title: "The Persistence of Dreams",
    artistId: "artist-2",
    artistName: "Sulaiman Orakzai",
    image: "/artworks/surrealist-dream.png",
    price: 1200,
    medium: "Digital Print on Canvas",
    style: "Surrealism",
    dimensions: "70 × 70 cm",
    year: 2025,
    description:
      "A dizzying voyage into the unconscious, this digital canvas layers impossible geographies and melting time to create a dreamscape of extraordinary richness. Dali meets the digital age in this breathtaking composition.",
    tags: ["surrealism", "dream", "fantasy", "digital", "cosmos", "clock"],
    category: "Digital Art",
    inStock: true,
    edition: "Limited Edition 1/25",
    likes: 3102,
    views: 14500,
    featured: true,
  },
  {
    id: "art-9",
    title: "Urban Awakenings",
    artistId: "artist-6",
    artistName: "Sohaib Shah",
    image: "/artworks/street-art-graffiti.png",
    price: 4690,
    medium: "Archival Pigment Print",
    style: "Street Art",
    dimensions: "90 × 60 cm",
    year: 2024,
    description:
      "Documented by Sohaib himself, this photograph of one of his most celebrated murals captures the raw energy and political charge of his street-based practice. An important document of contemporary urban art.",
    tags: ["street art", "urban", "graffiti", "social", "photography", "mural"],
    category: "Photography",
    inStock: true,
    likes: 1456,
    views: 7200,
  },
  {
    id: "art-10",
    title: "Midnight Manhattan",
    artistId: "artist-6",
    artistName: "Sohaib Shah",
    image: "/artworks/charcoal-sketch.png",
    price: 3960,
    medium: "Charcoal on Paper",
    style: "Urban / Observational",
    dimensions: "50 × 50 cm",
    year: 2023,
    description:
      "Drawn on-location over three nights in Brooklyn, this large-format charcoal drawing captures the Manhattan skyline with an immediacy and gestural energy that no photograph could replicate. A powerfully atmospheric urban study.",
    tags: ["charcoal", "cityscape", "manhattan", "drawing", "urban", "night"],
    category: "Drawing",
    inStock: true,
    likes: 788,
    views: 3400,
  },
];

export const categories = [
  { label: "All", value: "all" },
  { label: "Painting", value: "Painting" },
  { label: "Digital Art", value: "Digital Art" },
  { label: "Sculpture", value: "Sculpture" },
  { label: "Photography", value: "Photography" },
  { label: "Drawing", value: "Drawing" },
  { label: "Print", value: "Print" },
];

export const styles = [
  "Abstract Expressionism",
  "Figurative / Portrait",
  "Geometric / Minimalist",
  "Landscape",
  "Digital / Cyberpunk",
  "Contemporary Sculpture",
  "Post-Impressionism",
  "Surrealism",
  "Street Art",
  "Urban / Observational",
];
