export type Book = {
  id: string;
  title: string;
  description: string;
  cover: any;
  pages: string[];
};

export const books: Book[] = [
  {
    id: 'first-time-on-earth',
    title: 'My First Time On Earth',
    description:
      'A powerful story of self-discovery, pain, healing, and becoming.',
    cover: require('../../assets/images/Book_Cover.jpg'),
    pages: [
      'Chapter 1: The Beginning...',
      'Chapter 2: The Awakening...',
      'Chapter 3: The Realisation...',
    ],
  },
];
