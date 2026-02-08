// Book Data - Used for dynamic book details page
const booksData = [
  {
    id: 1,
    title: "Echoes of Silence",
    author: "R. Mehta",
    image: "images/optimized/Echoes of silence.jpg",
    genre: "Mystery",
    pages: 320,
    year: 2025,
    rating: 4,
    description: "Echoes of Silence is a gripping mystery novel that explores hidden truths, silent struggles, and the power of secrets. The story follows a journey through suspense, emotion, and unexpected twists.",
    review: "An atmospheric and clever mystery — couldn't put it down.",
    reviewer: "Priya K."
  },
  {
    id: 2,
    title: "Lost in Pages",
    author: "A. Collins",
    image: "images/optimized/lost in pages.jpg",
    genre: "Romance",
    pages: 280,
    year: 2024,
    rating: 4,
    description: "A charming romance about books, second chances, and finding home in unexpected chapters. Follow the journey of two souls who discover that sometimes the best stories are the ones we live.",
    review: "A delightful escape filled with heart and wit.",
    reviewer: "Maya S."
  },
  {
    id: 3,
    title: "The Final Chapter",
    author: "S. Verma",
    image: "images/optimized/the final chapter.jpg",
    genre: "Fantasy",
    pages: 450,
    year: 2025,
    rating: 5,
    description: "An epic finale filled with twists, wonder, and a cast of unforgettable characters. Experience a world where magic and destiny intertwine in ways you never imagined.",
    review: "A masterpiece that will leave you breathless.",
    reviewer: "Alex R."
  },
  {
    id: 4,
    title: "Whispers in Rain",
    author: "L. Kapoor",
    image: "images/optimized/whispers in rain.jpg",
    genre: "Romance",
    pages: 310,
    year: 2024,
    rating: 3,
    description: "A tender story following two strangers who find solace during a stormy season. As rain falls and secrets unfold, they discover that sometimes love finds you when you need it most.",
    review: "Emotionally resonant and beautifully written.",
    reviewer: "Jordan T."
  },
  {
    id: 5,
    title: "A New Dawn",
    author: "M. Rao",
    image: "images/optimized/a new dawn.jpg",
    genre: "Literary",
    pages: 295,
    year: 2025,
    rating: 4,
    description: "A hopeful tale of reinvention and the small moments that change a life forever. Join the protagonist on a transformative journey that will inspire you to embrace new beginnings.",
    review: "A beautiful reminder that it's never too late to start over.",
    reviewer: "Sam L."
  },
  {
    id: 6,
    title: "Threads of Fate",
    author: "P. Singh",
    image: "images/optimized/threads of fate.jpg",
    genre: "Mystery",
    pages: 380,
    year: 2024,
    rating: 4,
    description: "An interwoven narrative spanning generations, secrets, and the ties that bind. Uncover the mysteries hidden in family history and discover how the past shapes our future.",
    review: "A gripping saga that keeps you guessing until the very end.",
    reviewer: "Chris M."
  }
];

// Function to get book by ID
function getBookById(id) {
  return booksData.find(book => book.id === parseInt(id));
}

// Function to get all books except one (for related books)
function getRelatedBooks(currentId, limit = 3) {
  return booksData.filter(book => book.id !== parseInt(currentId)).slice(0, limit);
}
