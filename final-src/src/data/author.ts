export interface PurchaseLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface Book {
  slug: string;
  title: string;
  authorDisplayed: string;
  authorNote?: string;
  genre: string;
  format: string;
  series: string;
  status: "Published" | "Retail listings supplied" | "Coming Soon / Work in Progress";
  statusBadge: string;
  releaseYear: string;
  featured?: boolean;
  /**
   * Place the author's original cover file at /public/images/cover-my-idiot.jpg
   * (etc.) and set coverImage to "/images/..." to display it.
   */
  coverImage?: string;
  coverTheme: {
    bg: string;
    border: string;
    titleColor: string;
    accentColor: string;
  };
  description: string[];
  identifiers: {
    label: string;
    value: string;
  }[];
  publisher: string;
  pageCount: string;
  awardsAndReviews: string;
  purchaseLinks: PurchaseLink[];
  verificationNote?: string;
}

export interface CreativeProject {
  slug: string;
  title: string;
  category: string;
  statusLabel: string;
  summary: string;
}

export interface UniverseBookEntry {
  number: string;
  title: string;
  status: "Published" | "Retail listings supplied" | "Established Lineup (Unpublished)";
  description: string;
  href?: string;
}

export interface UniverseCharacter {
  name: string;
  role: string;
  introducedIn: string;
  summary: string;
}

export interface DestinyUniverseInfo {
  name: string;
  creator: string;
  totalBooks: number;
  officialConcept: string;
  oneLiner: string;
  simpleSummary: string[];
  themes: string[];
  timelineNote: string;
  characters: UniverseCharacter[];
  lineup: UniverseBookEntry[];
}

export interface AuthorProfile {
  name: string;
  penName: string;
  monogram: string;
  identity: string;
  heroRoleLine: string;
  tagline: string;
  heroIntro: string;
  shortDescription: string;
  location: string;
  /**
   * Place the author's real portrait photograph at public/images/dhairya-portrait.jpg
   * and set portraitImage: "/images/dhairya-portrait.jpg".
   * Do not replace with an AI-generated face.
   */
  portraitImage?: string;
  bio50: string;
  bio100: string;
  fullBio: string[];
  writingClub: {
    name: string;
    description: string;
  };
  contact: {
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    linktreeUrl: string;
    literaryAgent: string;
    purposes: string[];
  };
}

/**
 * ============================================================================
 * DHAIRYA KABRA — CENTRAL AUTHOR & CATALOG CONFIGURATION
 * Update any book details, release years, descriptions, or links here.
 * ============================================================================
 */
export const authorProfile: AuthorProfile = {
  name: "Dhairya Kabra",
  penName: "Dhairya Maheshwari",
  monogram: "DK",
  identity: "Novelist | Author | Storyteller | Creator of Fictional Worlds",
  heroRoleLine: "NOVELIST. STORYTELLER. CREATOR OF WORLDS.",
  tagline: "Every story has a world. Every world has a story.",
  heroIntro:
    "Explore the stories, discover the worlds and get to know the author behind the pages.",
  shortDescription:
    "An Indian author writing stories about love, friendship, mystery, human emotions and the unexpected turns of life.",
  location: "Rajasthan, India",
  portraitImage: "/images/dhairya-portrait.jpg",
  bio50:
    "Dhairya Kabra is an emerging Indian author passionate about storytelling, relationships and human emotions. His writing explores romance, friendship, mystery and coming-of-age experiences. Known for creating interconnected fictional worlds and relatable characters, he aims to turn everyday emotions into stories that stay with readers long after the final page.",
  bio100:
    "Dhairya Kabra is an Indian author and storyteller with a passion for exploring relationships, emotions and the unexpected turns of life. His work spans romance, mystery, coming-of-age fiction and interconnected story universes.\n\nAs the author of My Idiot and other creative works, Dhairya enjoys creating relatable characters, emotional journeys and stories that blend humour with heartfelt moments.\n\nBeyond writing, he is interested in literature, creative leadership, publishing and building a community of readers. Through his stories, he hopes to create experiences that readers can connect with, question and remember.",
  fullBio: [
    "Dhairya Kabra is an emerging Indian author, novelist and storyteller based in Rajasthan, India.",
    "His creative journey revolves around exploring human emotions, relationships, friendship, romance and the complexities of everyday life. With an interest in creating interconnected fictional worlds, he enjoys developing characters and narratives that go beyond a single story.",
    "He is the author of My Idiot and the creator of the Destiny Universe, an interconnected fiction project. His writing interests extend across contemporary romance, mystery and coming-of-age fiction.",
    "Apart from writing, Dhairya is passionate about literature, creative leadership and encouraging young voices. He founded Ink Paradox, a school writing club designed to give aspiring writers a platform to express themselves.",
    "For Dhairya, writing is more than putting words on paper. It is about creating characters, building worlds and leaving readers with something worth remembering.",
  ],
  writingClub: {
    name: "Ink Paradox",
    description:
      "A school writing club founded by Dhairya Kabra to encourage young voices and give aspiring writers a platform to express themselves.",
  },
  contact: {
    email: "dhairyakabra68@gmail.com",
    instagramHandle: "@kabrawrites",
    instagramUrl: "https://www.instagram.com/kabrawrites",
    linktreeUrl: "https://linktr.ee/Kabrawrites",
    literaryAgent: "Not currently confirmed",
    purposes: [
      "Reader enquiries",
      "Book purchase assistance",
      "Media and publicity",
      "Literary collaborations",
      "Professional enquiries",
    ],
  },
};

export const books: Book[] = [
  {
    slug: "my-idiot",
    title: "My Idiot",
    authorDisplayed: "Dhairya Kabra",
    genre: "Young Adult Fiction | School Romance",
    format: "Novel",
    series: "Destiny Universe",
    status: "Published",
    statusBadge: "Published · Featured Book",
    releaseYear: "2026",
    featured: true,
    coverImage: "/images/cover-my-idiot.jpg",
    coverTheme: {
      bg: "#345344",
      border: "#873E32",
      titleColor: "#E9DDC8",
      accentColor: "#E9DDC8",
    },
    description: [
      "My Idiot is a school-life romance revolving around Dev Singh Rajput and Avantika Sehrawat.",
      "Dev is spontaneous, humorous and unpredictable, while Avantika is disciplined, ambitious and determined. Their contrasting personalities create a journey filled with arguments, unexpected connections, friendship and emotions.",
      "As their lives become increasingly connected, they discover that relationships are rarely as simple as they seem.",
      "Sometimes, the people who enter our lives unexpectedly become the ones we remember the longest.",
    ],
    identifiers: [
      { label: "Kindle ASIN", value: "B0HG9JWK66" },
      { label: "Paperback ISBN (Amazon)", value: "9789379032528" },
      { label: "Flipkart Identifier", value: "9789379032522" },
    ],
    publisher: "Writer's Pocket",
    pageCount: "175 pages (eBook)",
    awardsAndReviews: "To be added",
    purchaseLinks: [
      {
        label: "Amazon Kindle",
        url: "https://www.amazon.in/My-Idiot-Dhairya-Kabra-ebook/dp/B0HG9JWK66",
        primary: true,
      },
      {
        label: "Amazon Paperback",
        url: "https://www.amazon.in/My-Idiot-Nick-Kabra/dp/9379032528",
      },
      {
        label: "Flipkart",
        url: "https://www.flipkart.com/product/p/itme?pid=9789379032522",
      },
      {
        label: "Google Play Books",
        url: "https://play.google.com/store/books/details?id=fagBEgAAQBAJ",
      },
      {
        label: "WritersPocket",
        url: "https://writerspocket.com/shop/8397e173-46e1-4ebe-8e70-62d6da4217f6",
      },
    ],
    verificationNote:
      "Note: Amazon Paperback listing shows ISBN 9789379032528 and Flipkart listing uses PID 9789379032522; confirm edition/imprint details before press distribution.",
  },
  {
    slug: "destiny",
    title: "Destiny: The True Friendship",
    authorDisplayed: "Dhairya Kabra (Pen Name: Dhairya Maheshwari)",
    authorNote:
      "The third title in the 11-book Destiny Universe lineup. Listed under pen name Dhairya Maheshwari on Amazon Kindle.",
    genre: "Friendship & Contemporary Fiction",
    format: "Ebook and Paperback listings",
    series: "Destiny Universe",
    status: "Published",
    statusBadge: "Published · Book 03",
    releaseYear: "2026",
    coverImage: "/images/cover-destiny.jpg",
    coverTheme: {
      bg: "#23262D",
      border: "#873E32",
      titleColor: "#E9DDC8",
      accentColor: "#C89B8B",
    },
    description: [
      "Destiny: The True Friendship is the third title in the established 11-book Destiny Universe lineup created by Dhairya Kabra.",
      "Friendship is a central part of its title and identity within the wider interconnected fictional world. Retail ebook and paperback listings are linked below.",
    ],
    identifiers: [
      { label: "Kindle ASIN", value: "B0HNZV9VQY" },
      { label: "Paperback ISBN (Amazon)", value: "9789379033966" },
      { label: "Flipkart Identifier", value: "9789379033963" },
    ],
    publisher: "Writer's Pocket",
    pageCount: "193 pages (eBook)",
    awardsAndReviews: "To be added",
    purchaseLinks: [
      {
        label: "Amazon Kindle",
        url: "https://www.amazon.in/DESTINY-Dhairya-Maheshwari-ebook/dp/B0HNZV9VQY",
        primary: true,
      },
      {
        label: "Amazon Paperback",
        url: "https://www.amazon.in/dp/9379033966",
      },
      {
        label: "Flipkart",
        url: "https://www.flipkart.com/product/p/itme?pid=9789379033963",
      },
      {
        label: "Google Play Books",
        url: "https://play.google.com/store/books/details?id=gmAOEgAAQBAJ",
      },
      {
        label: "WritersPocket",
        url: "https://writerspocket.com/shop/0acfd632-94eb-4021-b107-18df3b47b7e1",
      },
    ],
    verificationNote:
      "Retail editions: Amazon Kindle under pen name Dhairya Maheshwari (ASIN B0HNZV9VQY), Amazon Paperback (ISBN 9789379033966), and Flipkart (PID 9789379033963).",
  },
  {
    slug: "written-by-her",
    title: "Written By Her",
    authorDisplayed: "Dhairya Kabra",
    genre: "Romantic Mystery",
    format: "Novel",
    series: "Standalone",
    status: "Coming Soon / Work in Progress",
    statusBadge: "Coming Soon / Work in Progress",
    releaseYear: "Not announced",
    coverImage: "/images/cover-written-by-her.jpg",
    coverTheme: {
      bg: "#873E32",
      border: "#E9DDC8",
      titleColor: "#E9DDC8",
      accentColor: "#F5EFE4",
    },
    description: [
      "Some messages are unexpected. Some connections are difficult to explain.",
      "Written By Her explores the mysterious connection between Kabir and Vrindha Bansal through anonymous messages, an unusual novel and a mystery that gradually unfolds.",
      "A story about emotions, secrets, unexpected connections and the fine line between fiction and reality.",
    ],
    identifiers: [
      { label: "Publication Date", value: "Not announced" },
      { label: "ISBN", value: "Not available yet" },
      { label: "Purchase Link", value: "Coming soon" },
    ],
    publisher: "Not announced",
    pageCount: "Not announced",
    awardsAndReviews: "Not announced",
    purchaseLinks: [],
  },
];

export const creativeProjects: CreativeProject[] = [
  {
    slug: "the-destiny-universe",
    title: "The Destiny Universe",
    category: "11-Book Interconnected Fiction Universe",
    statusLabel: "Ongoing Creative World",
    summary:
      "An interconnected collection of 11 books created by Dhairya Kabra exploring love, friendship, heartbreak, second chances, and personal growth across one shared world.",
  },
  {
    slug: "the-ogs",
    title: "The OGS",
    category: "Book 02 · School-Life Fiction",
    statusLabel: "Lineup Title (Unpublished)",
    summary:
      "The second title in the established Destiny Universe lineup—a school-life fiction project exploring friendship and everyday experiences.",
  },
  {
    slug: "love-obsession-overruled",
    title: "Love Obsession Overruled",
    category: "Book 06 · Destiny Universe",
    statusLabel: "Lineup Title (Unpublished)",
    summary:
      "The sixth title in the established 11-book Destiny Universe lineup, part of Dhairya Kabra's wider interconnected fictional world.",
  },
];

export const destinyUniverse: DestinyUniverseInfo = {
  name: "The Destiny Universe",
  creator: "Dhairya Kabra",
  totalBooks: 11,
  officialConcept: "11 BOOKS. ONE UNIVERSE. COUNTLESS STORIES.",
  oneLiner: "Different people. Different stories. One connected universe.",
  simpleSummary: [
    "The Destiny Universe is an interconnected fictional universe created by Indian author Dhairya Kabra. It consists of 11 books that explore different aspects of human life, including love, friendship, relationships, memories, heartbreak, and personal growth.",
    "It begins with characters such as Dev Singh Rajput and Avantika Sehrawat, who are central to the early storyline. Later, beginning with A Letter to Her, AAR becomes the main character—allowing the universe to grow and explore new perspectives within one shared fictional world.",
  ],
  themes: [
    "Love",
    "Friendship",
    "Relationships",
    "School Life",
    "Memories",
    "Heartbreak",
    "Misunderstandings",
    "Personal Growth",
    "Choices & Consequences",
    "Second Chances",
  ],
  timelineNote:
    "Note: The 11 titles below represent the established book lineup of the Destiny Universe and do not automatically represent the exact chronological order of every event in the fictional timeline.",
  characters: [
    {
      name: "Dev Singh Rajput",
      role: "Early Central Character (Inspired by Dhairya Kabra)",
      introducedIn: "Book 01 — My Idiot",
      summary:
        "One of the central characters associated with the beginning of the Destiny Universe, introduced in My Idiot.",
    },
    {
      name: "Avantika Sehrawat",
      role: "Central Character Across the Early Destiny Storyline",
      introducedIn: "Book 01 — My Idiot",
      summary:
        "Introduced alongside Dev in My Idiot, Avantika remains an important part of the wider Destiny storyline rather than appearing in only a single book.",
    },
    {
      name: "AAR",
      role: "Later Main Character (Transition Point)",
      introducedIn: "Book 04 — A Letter to Her",
      summary:
        "Beginning with A Letter to Her, the central focus transitions and AAR takes over as the main character as the wider universe continues to grow.",
    },
  ],
  lineup: [
    {
      number: "01",
      title: "My Idiot",
      status: "Published",
      description:
        "Introduces Dev Singh Rajput and Avantika Sehrawat. A school-life romance forming the starting point for the Destiny Universe.",
      href: "/books/my-idiot",
    },
    {
      number: "02",
      title: "The OGS",
      status: "Established Lineup (Unpublished)",
      description:
        "The second title in the established universe lineup. A school-life fiction project.",
    },
    {
      number: "03",
      title: "Destiny: The True Friendship",
      status: "Published",
      description:
        "The third title in the universe, where friendship is a central part of its title and identity.",
      href: "/books/destiny",
    },
    {
      number: "04",
      title: "A Letter to Her",
      status: "Established Lineup (Unpublished)",
      description:
        "An important transition point in the Destiny Universe—AAR takes over as the main character from this book onward.",
    },
    {
      number: "05",
      title: "The Second Chance",
      status: "Established Lineup (Unpublished)",
      description:
        "The fifth title in the Destiny Universe, belonging to the larger interconnected collection.",
    },
    {
      number: "06",
      title: "Love Obsession Overruled",
      status: "Established Lineup (Unpublished)",
      description:
        "The sixth title in the Destiny Universe, part of the same wider fictional world.",
    },
    {
      number: "07",
      title: "What If",
      status: "Established Lineup (Unpublished)",
      description:
        "The seventh title in the Destiny Universe, belonging to the larger collection of interconnected stories.",
    },
    {
      number: "08",
      title: "It Was a Dream",
      status: "Established Lineup (Unpublished)",
      description:
        "The eighth title in the Destiny Universe, another part of the interconnected fictional world.",
    },
    {
      number: "09",
      title: "No, It Was Not",
      status: "Established Lineup (Unpublished)",
      description:
        "The ninth title in the Destiny Universe, belonging to the same fictional world.",
    },
    {
      number: "10",
      title: "Also, I Love Snow",
      status: "Established Lineup (Unpublished)",
      description:
        "The tenth title in the Destiny Universe, part of the wider Destiny collection.",
    },
    {
      number: "11",
      title: "Destiny: The Untold Chapter",
      status: "Established Lineup (Unpublished)",
      description:
        "The eleventh title in the universe, completing the established lineup of 11 titles.",
    },
  ],
};

export const featuredBook = books.find((b) => b.featured) ?? books[0];
