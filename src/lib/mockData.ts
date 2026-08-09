import { MediaItem } from './types';

export const MOCK_MEDIA: MediaItem[] = [
  {
    id: 'cyberpunk-edgerunners',
    tmdbId: 105248,
    anilistId: 127230,
    title: 'Cyberpunk: Edgerunners',
    overview: 'A street kid trying to survive in a technology and body modification-obsessed city of the future. Having everything to lose, he chooses to stay alive by becoming an edgerunner: a mercenary outlaw also known as a cyberpunk.',
    type: 'anime',
    posterPath: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop',
    rating: 8.9,
    matchPercentage: 99,
    ageRating: 'TV-MA',
    releaseYear: 2022,
    seasonsCount: 1,
    genres: ['Anime', 'Sci-Fi', 'Action', 'Cyberpunk'],
    trailerUrl: 'JtqIas3bYhg',
    featured: true,
    trending: true,
    top10Position: 1,
    language: 'Japanese / English',
    cast: [
      { name: 'KENN', character: 'David Martinez' },
      { name: 'Aoi Yuuki', character: 'Lucy' },
      { name: 'Hiroki Touchi', character: 'Maine' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodesCount: 10,
        episodes: Array.from({ length: 10 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 1,
          title: `Episode ${i + 1}: ${['Let You Down', 'Like a Boy', 'Smooth Criminal', 'My Moon My Man', 'All Eyez On Me', 'Girl on Fire', 'Like a Virgin', 'Stay', 'Humanity', 'My Way'][i]}`,
          overview: `David faces the consequences of the chrome cyberware installation while navigating Night City's brutal corporate landscape.`,
          duration: '24m',
          thumbnail: `https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop`
        }))
      }
    ]
  },
  {
    id: 'stranger-things',
    tmdbId: 66732,
    title: 'Stranger Things',
    overview: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    type: 'tv',
    posterPath: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    rating: 8.7,
    matchPercentage: 98,
    ageRating: 'TV-14',
    releaseYear: 2022,
    seasonsCount: 4,
    genres: ['Sci-Fi', 'Horror', 'Drama', 'Mystery'],
    trailerUrl: 'b9EkMc79ZSU',
    featured: true,
    trending: true,
    top10Position: 2,
    language: 'English',
    cast: [
      { name: 'Millie Bobby Brown', character: 'Eleven' },
      { name: 'Finn Wolfhard', character: 'Mike Wheeler' },
      { name: 'Winona Ryder', character: 'Joyce Byers' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodesCount: 8,
        episodes: Array.from({ length: 8 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 1,
          title: `Chapter ${i + 1}: ${['The Vanishing of Will Byers', 'The Weirdo on Maple Street', 'Holly, Jolly', 'The Body', 'The Flea and the Acrobat', 'The Monster', 'The Bathtub', 'The Upside Down'][i]}`,
          overview: 'Mysterious events plague Hawkins, Indiana following Will Byers disappearance.',
          duration: '50m',
          thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop'
        }))
      },
      {
        seasonNumber: 2,
        title: 'Season 2',
        episodesCount: 9,
        episodes: Array.from({ length: 9 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 2,
          title: `Chapter ${i + 1}: ${['MADMAX', 'Trick or Treat, Freak', 'The Pollywog', 'Will the Wise', 'Dig Dug', 'The Spy', 'The Lost Sister', 'The Mind Flayer', 'The Gate'][i]}`,
          overview: 'Will experiences terrifying visions of a shadow monster as Halloween approaches.',
          duration: '55m',
          thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop'
        }))
      }
    ]
  },
  {
    id: 'dune-part-two',
    tmdbId: 693134,
    title: 'Dune: Part Two',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.',
    type: 'movie',
    posterPath: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    rating: 8.8,
    matchPercentage: 97,
    ageRating: 'PG-13',
    releaseYear: 2024,
    duration: '2h 46m',
    genres: ['Sci-Fi', 'Adventure', 'Action', 'Drama'],
    trailerUrl: 'Way9Dexny3w',
    featured: true,
    trending: true,
    top10Position: 3,
    language: 'English',
    cast: [
      { name: 'Timothée Chalamet', character: 'Paul Atreides' },
      { name: 'Zendaya', character: 'Chani' },
      { name: 'Rebecca Ferguson', character: 'Lady Jessica' }
    ]
  },
  {
    id: 'attack-on-titan',
    tmdbId: 1429,
    anilistId: 16498,
    title: 'Attack on Titan (Shingeki no Kyojin)',
    overview: 'After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.',
    type: 'anime',
    posterPath: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    rating: 9.1,
    matchPercentage: 99,
    ageRating: 'TV-MA',
    releaseYear: 2023,
    seasonsCount: 4,
    genres: ['Anime', 'Action', 'Fantasy', 'Mystery'],
    trailerUrl: 'M_OauHnAFc8',
    featured: false,
    trending: true,
    top10Position: 4,
    language: 'Japanese',
    cast: [
      { name: 'Yuki Kaji', character: 'Eren Yeager' },
      { name: 'Yui Ishikawa', character: 'Mikasa Ackerman' },
      { name: 'Marina Inoue', character: 'Armin Arlert' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodesCount: 25,
        episodes: Array.from({ length: 12 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 1,
          title: `Episode ${i + 1}: ${['To You, 2,000 Years in the Future', 'That Day', 'A Dim Light Amid Despair', 'The Night of the Disbanding Ceremony', 'First Battle', 'The World the Girl Saw', 'Small Blade', 'I Can Hear His Heartbeat', 'Whereabouts of His Left Arm', 'Response', 'Icon', 'Wound'][i]}`,
          overview: 'Humanity lives behind three colossal concentric walls to protect against giant cannibalistic Titans.',
          duration: '24m',
          thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop'
        }))
      }
    ]
  },
  {
    id: 'breaking-bad',
    tmdbId: 1396,
    title: 'Breaking Bad',
    overview: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family\'s financial future.',
    type: 'tv',
    posterPath: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1600&auto=format&fit=crop',
    rating: 9.5,
    matchPercentage: 99,
    ageRating: 'TV-MA',
    releaseYear: 2013,
    seasonsCount: 5,
    genres: ['Drama', 'Crime', 'Thriller'],
    trailerUrl: 'HhesaQXLuRY',
    featured: false,
    trending: true,
    top10Position: 5,
    language: 'English',
    cast: [
      { name: 'Bryan Cranston', character: 'Walter White' },
      { name: 'Aaron Paul', character: 'Jesse Pinkman' },
      { name: 'Anna Gunn', character: 'Skyler White' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodesCount: 7,
        episodes: Array.from({ length: 7 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 1,
          title: `Episode ${i + 1}: ${['Pilot', 'Cat\'s in the Bag...', '...And the Bag\'s in the River', 'Cancer Man', 'Gray Matter', 'Crazy Handful of Nothin\'', 'A No-Rough-Stuff-Type Deal'][i]}`,
          overview: 'Walter White enters the high-stakes underworld of crystal meth synthesis.',
          duration: '48m',
          thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop'
        }))
      }
    ]
  },
  {
    id: 'oppenheimer',
    tmdbId: 872585,
    title: 'Oppenheimer',
    overview: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.',
    type: 'movie',
    posterPath: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
    rating: 8.9,
    matchPercentage: 96,
    ageRating: 'R',
    releaseYear: 2023,
    duration: '3h 00m',
    genres: ['Biography', 'Drama', 'History'],
    trailerUrl: 'uYPbbksJxIg',
    featured: false,
    trending: true,
    top10Position: 6,
    language: 'English',
    cast: [
      { name: 'Cillian Murphy', character: 'J. Robert Oppenheimer' },
      { name: 'Emily Blunt', character: 'Katherine Oppenheimer' },
      { name: 'Matt Damon', character: 'Leslie Groves' }
    ]
  },
  {
    id: 'demon-slayer',
    tmdbId: 85937,
    anilistId: 101922,
    title: 'Demon Slayer: Kimetsu no Yaiba',
    overview: 'A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon herself. Tanjiro sets out to become a demon slayer to avenge his family and cure his sister.',
    type: 'anime',
    posterPath: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop',
    rating: 8.7,
    matchPercentage: 98,
    ageRating: 'TV-14',
    releaseYear: 2023,
    seasonsCount: 4,
    genres: ['Anime', 'Action', 'Supernatural', 'Fantasy'],
    trailerUrl: 'VQGCKyvzIM4',
    featured: false,
    trending: true,
    top10Position: 7,
    language: 'Japanese',
    cast: [
      { name: 'Natsuki Hanae', character: 'Tanjiro Kamado' },
      { name: 'Akari Kito', character: 'Nezuko Kamado' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Unwavering Resolve Arc',
        episodesCount: 26,
        episodes: Array.from({ length: 12 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 1,
          title: `Episode ${i + 1}: ${['Cruelty', 'Trainer Sakonji Urokodaki', 'Final Selection', 'Sabito and Makomo', 'My Own Steel', 'Swordsman Accompanying a Demon', 'Muzan Kibutsuji', 'The Smell of Enchanting Blood', 'Temari Demon and Arrow Demon', 'Together Forever', 'Tsuzumi Mansion', 'The Boar Bares Its Teeth'][i]}`,
          overview: 'Tanjiro undergoes rigorous training on Mount Sagiri.',
          duration: '24m',
          thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop'
        }))
      }
    ]
  },
  {
    id: 'the-batman',
    tmdbId: 414906,
    title: 'The Batman',
    overview: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption and question his family\'s involvement.',
    type: 'movie',
    posterPath: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1600&auto=format&fit=crop',
    rating: 8.1,
    matchPercentage: 94,
    ageRating: 'PG-13',
    releaseYear: 2022,
    duration: '2h 56m',
    genres: ['Action', 'Crime', 'Drama', 'Mystery'],
    trailerUrl: 'mqqft2x_Aa4',
    featured: false,
    trending: true,
    top10Position: 8,
    language: 'English',
    cast: [
      { name: 'Robert Pattinson', character: 'Bruce Wayne / Batman' },
      { name: 'Zoë Kravitz', character: 'Selina Kyle / Catwoman' },
      { name: 'Paul Dano', character: 'The Riddler' }
    ]
  },
  {
    id: 'arcane',
    tmdbId: 94605,
    title: 'Arcane: League of Legends',
    overview: 'Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and incompatible convictions.',
    type: 'tv',
    posterPath: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1600&auto=format&fit=crop',
    rating: 9.0,
    matchPercentage: 99,
    ageRating: 'TV-14',
    releaseYear: 2024,
    seasonsCount: 2,
    genres: ['Sci-Fi', 'Action', 'Animation', 'Fantasy'],
    trailerUrl: 'fXmAurh012s',
    featured: false,
    trending: true,
    top10Position: 9,
    language: 'English',
    cast: [
      { name: 'Hailee Steinfeld', character: 'Vi' },
      { name: 'Ella Purnell', character: 'Jinx' }
    ],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodesCount: 9,
        episodes: Array.from({ length: 9 }).map((_, i) => ({
          episodeNumber: i + 1,
          seasonNumber: 1,
          title: `Act ${Math.floor(i / 3) + 1} - Episode ${i + 1}`,
          overview: 'Tensions rise between the utopian city of Piltover and the oppressed underground of Zaun.',
          duration: '42m',
          thumbnail: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop'
        }))
      }
    ]
  },
  {
    id: 'interstellar',
    tmdbId: 157336,
    title: 'Interstellar',
    overview: 'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.',
    type: 'movie',
    posterPath: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    backdropPath: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1600&auto=format&fit=crop',
    rating: 8.7,
    matchPercentage: 98,
    ageRating: 'PG-13',
    releaseYear: 2014,
    duration: '2h 49m',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    trailerUrl: 'zSWdZVtXT7E',
    featured: false,
    trending: true,
    top10Position: 10,
    language: 'English',
    cast: [
      { name: 'Matthew McConaughey', character: 'Cooper' },
      { name: 'Anne Hathaway', character: 'Brand' },
      { name: 'Jessica Chastain', character: 'Murph' }
    ]
  }
];

export const GENRES = [
  'All',
  'Action',
  'Anime',
  'Sci-Fi',
  'Drama',
  'Crime',
  'Fantasy',
  'Mystery',
  'Horror',
  'Adventure'
];
