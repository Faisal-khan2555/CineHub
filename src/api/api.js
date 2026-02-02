import {
  getPopularMoviesUrl,
  getTopRatedMoviesUrl,
  getUpcomingMoviesUrl,
  getMovieDetailUrl,
  getMovieCreditUrl,
  getMovieImageUrl,
  getMovieRecommendationsUrl,
  getSearchMovieUrl,
  getPopularTVShowUrl,
  getTopRatedTVShowUrl,
  getOnTheAirTVShowUrl,
  getSearchTvUrl,
  getTvShowDetailUrl,
  getTvShowCreditUrl,
  getTvShowImageUrl,
  getTvShowRecommendationsUrl,
  getMovieVideoUrl,
  getTvShowVideoUrl,
  getMustWatchMoviesUrl,
  getMustWatchTVShowUrl,
} from "./url";

let networkWarningShown = false;
const REQUEST_TIMEOUT_MS = 5000;

const SAMPLE_MOVIES = [
  {
    id: 910001,
    title: "Inception",
    name: "Inception",
    overview: "A skilled thief who steals corporate secrets through dream-sharing technology.",
    poster_path: "/q6725aR8Zs4IwsUuu7F8N6KzvJv.jpg",
    backdrop_path: "/s7P2v2t44zhots1HseovclL4CeC.jpg",
    vote_average: 8.8,
    genre_ids: [28, 12, 878],
    genres: [
      { id: 28, name: "Action" },
      { id: 12, name: "Adventure" },
      { id: 878, name: "Science Fiction" },
    ],
  },
  {
    id: 910002,
    title: "The Dark Knight",
    name: "The Dark Knight",
    overview: "When the menace known as The Joker wreaks havoc on Gotham.",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    vote_average: 9.0,
    genre_ids: [28, 80, 18],
    genres: [
      { id: 28, name: "Action" },
      { id: 80, name: "Crime" },
      { id: 18, name: "Drama" },
    ],
  },
  {
    id: 910003,
    title: "Interstellar",
    name: "Interstellar",
    overview: "A team of explorers travel through a wormhole in space.",
    poster_path: "/gEU2QniY6khSIx1TNke+UW+0vID.jpg",
    backdrop_path: "/xJHokMbljvjANYikOuVl8ySeUYc.jpg",
    vote_average: 8.6,
    genre_ids: [12, 18, 878],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 18, name: "Drama" },
      { id: 878, name: "Science Fiction" },
    ],
  },
  {
    id: 910004,
    title: "Avatar",
    name: "Avatar",
    overview: "A paraplegic Marine dispatched to Pandora becomes torn between following orders.",
    poster_path: "/kyeqWdyS2884A45B95c80TA8kPI.jpg",
    backdrop_path: "/vL5LR0wqAIVhK28uT7Ff2UInY1X.jpg",
    vote_average: 7.8,
    genre_ids: [28, 12, 14, 878],
    genres: [
      { id: 28, name: "Action" },
      { id: 12, name: "Adventure" },
      { id: 14, name: "Fantasy" },
      { id: 878, name: "Science Fiction" },
    ],
  },
  {
    id: 910005,
    title: "The Matrix",
    name: "The Matrix",
    overview: "A computer programmer discovers that reality is a simulation.",
    poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop_path: "/w2sEQgEMHMBwz4Qvj0h35P6Wn1a.jpg",
    vote_average: 8.7,
    genre_ids: [28, 878, 53],
    genres: [
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
      { id: 53, name: "Thriller" },
    ],
  },
  {
    id: 910006,
    title: "Pulp Fiction",
    name: "Pulp Fiction",
    overview: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine.",
    poster_path: "/d5iIlFn5s0ImszYzBPbOYKQmG_d.jpg",
    backdrop_path: "/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
    vote_average: 8.9,
    genre_ids: [53, 80],
    genres: [
      { id: 53, name: "Thriller" },
      { id: 80, name: "Crime" },
    ],
  },
  {
    id: 910007,
    title: "Forrest Gump",
    name: "Forrest Gump",
    overview: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man.",
    poster_path: "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    backdrop_path: "/3h1JZGDhZ8usvUMwgEAn2n2zD5b.jpg",
    vote_average: 8.8,
    genre_ids: [35, 18],
    genres: [
      { id: 35, name: "Comedy" },
      { id: 18, name: "Drama" },
    ],
  },
  {
    id: 910008,
    title: "The Shawshank Redemption",
    name: "The Shawshank Redemption",
    overview: "Two imprisoned men bond over years, finding solace and eventual redemption.",
    poster_path: "/9cqNxxWXNDNVYgCGWf1G0hP4S4P.jpg",
    backdrop_path: "/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    vote_average: 9.3,
    genre_ids: [18, 80],
    genres: [
      { id: 18, name: "Drama" },
      { id: 80, name: "Crime" },
    ],
  },
  {
    id: 910009,
    title: "Gladiator",
    name: "Gladiator",
    overview: "A former Roman General sets out to exact vengeance against the corrupt emperor.",
    poster_path: "/ty8TGRWGIl3O818NXYc1Dk6q4sC.jpg",
    backdrop_path: "/A8R4sQONd0fN4k1iEwSksSGEtO8.jpg",
    vote_average: 8.5,
    genre_ids: [12, 28, 18],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 28, name: "Action" },
      { id: 18, name: "Drama" },
    ],
  },
  {
    id: 910010,
    title: "The Godfather",
    name: "The Godfather",
    overview: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
    poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    backdrop_path: "/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg",
    vote_average: 9.2,
    genre_ids: [18, 80],
    genres: [
      { id: 18, name: "Drama" },
      { id: 80, name: "Crime" },
    ],
  },
  {
    id: 910011,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    name: "The Lord of the Rings: The Fellowship of the Ring",
    overview: "A meek Hobbit and eight companions set out on a journey to destroy the One Ring.",
    poster_path: "/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    backdrop_path: "/zhd4Y2X4tOIAaZiQT2t77rX53zg.jpg",
    vote_average: 8.8,
    genre_ids: [12, 14, 28],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 14, name: "Fantasy" },
      { id: 28, name: "Action" },
    ],
  },
  {
    id: 910012,
    title: "The Dark Knight Rises",
    name: "The Dark Knight Rises",
    overview: "Batman faces a new threat from the merciless Catwoman and doppleganger Bane.",
    poster_path: "/vzvKcPQ4o7TjWeGIn0aGC9FeVNu.jpg",
    backdrop_path: "/3bZgnGQpnhyNXTc3sEz1Kfyg1dY.jpg",
    vote_average: 8.4,
    genre_ids: [28, 80, 18],
    genres: [
      { id: 28, name: "Action" },
      { id: 80, name: "Crime" },
      { id: 18, name: "Drama" },
    ],
  },
  {
    id: 910013,
    title: "Fight Club",
    name: "Fight Club",
    overview: "An insomniac office worker and a soap salesman build a global organization to fight.",
    poster_path: "/a26cQPRhJPX6GbWfQbvZdrrp9j9.jpg",
    backdrop_path: "/wSJPjqp2AZWQ6REaqkMuXsCIs64.jpg",
    vote_average: 8.8,
    genre_ids: [18],
    genres: [{ id: 18, name: "Drama" }],
  },
  {
    id: 910014,
    title: "The Avengers",
    name: "The Avengers",
    overview: "Earth's mightiest heroes must come together and learn to fight as a team.",
    poster_path: "/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    backdrop_path: "/hbn46fQaRmlpBuUrEiFqv0GDL6Y.jpg",
    vote_average: 8.0,
    genre_ids: [28, 12, 878],
    genres: [
      { id: 28, name: "Action" },
      { id: 12, name: "Adventure" },
      { id: 878, name: "Science Fiction" },
    ],
  },
  {
    id: 910015,
    title: "Toy Story",
    name: "Toy Story",
    overview: "A cowboy doll is profoundly threatened when a new spaceman figure supplants him.",
    poster_path: "/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    backdrop_path: "/mPT0X4bysu04i2d3goypYuluB6B.jpg",
    vote_average: 8.1,
    genre_ids: [16, 35, 10751],
    genres: [
      { id: 16, name: "Animation" },
      { id: 35, name: "Comedy" },
      { id: 10751, name: "Family" },
    ],
  },
  {
    id: 910016,
    title: "Jurassic Park",
    name: "Jurassic Park",
    overview: "A pragmatic paleontologist visiting an almost complete theme park on an island.",
    poster_path: "/jnsvQhVM2qnD0pxq4z7kOEbN8vm.jpg",
    backdrop_path: "/aYT0zg74XFsVdewLNq0ehxvQt0i.jpg",
    vote_average: 8.1,
    genre_ids: [12, 878, 53],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 878, name: "Science Fiction" },
      { id: 53, name: "Thriller" },
    ],
  },
  {
    id: 910017,
    title: "The Lion King",
    name: "The Lion King",
    overview: "Lion cub and future king Simba searches for his identity after the murder of his father.",
    poster_path: "/dzBtMocZuJbjLOXvrl4zGYigDzh.jpg",
    backdrop_path: "/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    vote_average: 8.5,
    genre_ids: [16, 18, 10751],
    genres: [
      { id: 16, name: "Animation" },
      { id: 18, name: "Drama" },
      { id: 10751, name: "Family" },
    ],
  },
  {
    id: 910018,
    title: "Titanic",
    name: "Titanic",
    overview: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard RMS Titanic.",
    poster_path: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    backdrop_path: "/f0B2F3A6XfJqjJ4M8Llf2CjaYkq.jpg",
    vote_average: 7.9,
    genre_ids: [18, 10749],
    genres: [
      { id: 18, name: "Drama" },
      { id: 10749, name: "Romance" },
    ],
  },
  {
    id: 910019,
    title: "Star Wars: Episode IV - A New Hope",
    name: "Star Wars: Episode IV - A New Hope",
    overview: "Luke Skywalker joins forces with a Jedi Knight to save the galaxy from the Empire.",
    poster_path: "/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
    backdrop_path: "/c1J2bZdyJrhvTZk9e5wQJ2oPb6U.jpg",
    vote_average: 8.1,
    genre_ids: [12, 28, 878],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
    ],
  },
  {
    id: 910020,
    title: "The Silence of the Lambs",
    name: "The Silence of the Lambs",
    overview: "Young FBI cadet must confide in an incarcerated cannibal killer to catch another serial killer.",
    poster_path: "/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg",
    backdrop_path: "/9xz6WPM3WBiV1TTQzKPuUCH5Gmd.jpg",
    vote_average: 8.3,
    genre_ids: [80, 18, 53],
    genres: [
      { id: 80, name: "Crime" },
      { id: 18, name: "Drama" },
      { id: 53, name: "Thriller" },
    ],
  },
];

const SAMPLE_TV = [
  {
    id: 920001,
    title: "Breaking Bad",
    name: "Breaking Bad",
    overview: "A high school chemistry teacher turned meth kingpin.",
    poster_path: "/ggJZtGjWrePuTPVQ6i5ab7I2N6L.jpg",
    backdrop_path: "/xnzIm0nVEFW3xvzd4QcgewjdePo.jpg",
    vote_average: 9.5,
    genre_ids: [80, 18],
    genres: [
      { id: 80, name: "Crime" },
      { id: 18, name: "Drama" },
    ],
    seasons: [
      {
        id: 930001,
        season_number: 1,
        name: "Season 1",
        episode_count: 7,
        poster_path: "/ggJZtGjWrePuTPVQ6i5ab7I2N6L.jpg",
      },
    ],
  },
  {
    id: 920002,
    title: "Game of Thrones",
    name: "Game of Thrones",
    overview: "Nine noble families fight for control of the mythical land of Westeros.",
    poster_path: "/1XS1oqL89opfnbLl6p12K7aX1w8.jpg",
    backdrop_path: "/gX8SurPIggVVDYc0IYkgZo0K07i.jpg",
    vote_average: 9.2,
    genre_ids: [10759, 10765, 18],
    genres: [
      { id: 10759, name: "Action & Adventure" },
      { id: 10765, name: "Sci-Fi & Fantasy" },
      { id: 18, name: "Drama" },
    ],
    seasons: [
      {
        id: 930002,
        season_number: 1,
        name: "Season 1",
        episode_count: 10,
        poster_path: "/1XS1oqL89opfnbLl6p12K7aX1w8.jpg",
      },
    ],
  },
  {
    id: 920003,
    title: "The Office",
    name: "The Office",
    overview: "A mockumentary about everyday office life.",
    poster_path: "/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg",
    backdrop_path: "/vqqHlVPC15KhRB4yEVMgeorg0Jd.jpg",
    vote_average: 9.0,
    genre_ids: [35, 18],
    genres: [
      { id: 35, name: "Comedy" },
      { id: 18, name: "Drama" },
    ],
    seasons: [
      {
        id: 930003,
        season_number: 1,
        name: "Season 1",
        episode_count: 6,
        poster_path: "/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg",
      },
    ],
  },
  {
    id: 920004,
    title: "Stranger Things",
    name: "Stranger Things",
    overview: "A mysterious disappearance in a small town leads to supernatural discoveries.",
    poster_path: "/49WJfeN0moxb9IPfGn8knsT7gB1.jpg",
    backdrop_path: "/c0RoWWpeKCd_SOkc20aiIlD5vKE.jpg",
    vote_average: 8.7,
    genre_ids: [18, 10765, 9648],
    genres: [
      { id: 18, name: "Drama" },
      { id: 10765, name: "Sci-Fi & Fantasy" },
      { id: 9648, name: "Mystery" },
    ],
    seasons: [
      {
        id: 930004,
        season_number: 1,
        name: "Season 1",
        episode_count: 8,
        poster_path: "/49WJfeN0moxb9IPfGn8knsT7gB1.jpg",
      },
    ],
  },
  {
    id: 920005,
    title: "Friends",
    name: "Friends",
    overview: "Six young adults navigate life and friendship in New York City.",
    poster_path: "/f496cm9enuEsZkSPzCwnTESEK5s.jpg",
    backdrop_path: "/4X7ULvV1Hxji21RLpCp0owM4bVb.jpg",
    vote_average: 8.9,
    genre_ids: [35, 18],
    genres: [
      { id: 35, name: "Comedy" },
      { id: 18, name: "Drama" },
    ],
    seasons: [
      {
        id: 930005,
        season_number: 1,
        name: "Season 1",
        episode_count: 24,
        poster_path: "/f496cm9enuEsZkSPzCwnTESEK5s.jpg",
      },
    ],
  },
  {
    id: 920006,
    title: "The Crown",
    name: "The Crown",
    overview: "A dramatization of the life of Queen Elizabeth II.",
    poster_path: "/5DUMPBSnHOZsbBv81GFXZXvDpo6.jpg",
    backdrop_path: "/wrUMW7igvNHvnEYb4vkJvlXM9sF.jpg",
    vote_average: 8.6,
    genre_ids: [18],
    genres: [
      { id: 18, name: "Drama" },
    ],
    seasons: [
      {
        id: 930006,
        season_number: 1,
        name: "Season 1",
        episode_count: 10,
        poster_path: "/5DUMPBSnHOZsbBv81GFXZXvDpo6.jpg",
      },
    ],
  },
  {
    id: 920007,
    title: "The Mandalorian",
    name: "The Mandalorian",
    overview: "A lone gunfighter makes his way through the outer reaches of the galaxy.",
    poster_path: "/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
    backdrop_path: "/8Q3k0tXDT5PdWou4AKTgGIa13hg.jpg",
    vote_average: 8.7,
    genre_ids: [10765, 10759, 18],
    genres: [
      { id: 10765, name: "Sci-Fi & Fantasy" },
      { id: 10759, name: "Action & Adventure" },
      { id: 18, name: "Drama" },
    ],
    seasons: [
      {
        id: 930007,
        season_number: 1,
        name: "Season 1",
        episode_count: 8,
        poster_path: "/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
      },
    ],
  },
  {
    id: 920008,
    title: "Westworld",
    name: "Westworld",
    overview: "A dark odyssey about the dawn of artificial consciousness.",
    poster_path: "/y55oBgf6bVmiQhGaeAMNy3eoxxq.jpg",
    backdrop_path: "/17B71m9P9r1cqKEDUhK8ZVnYFpm.jpg",
    vote_average: 8.6,
    genre_ids: [18, 10765, 9648],
    genres: [
      { id: 18, name: "Drama" },
      { id: 10765, name: "Sci-Fi & Fantasy" },
      { id: 9648, name: "Mystery" },
    ],
    seasons: [
      {
        id: 930008,
        season_number: 1,
        name: "Season 1",
        episode_count: 10,
        poster_path: "/y55oBgf6bVmiQhGaeAMNy3eoxxq.jpg",
      },
    ],
  },
  {
    id: 920009,
    title: "The Boys",
    name: "The Boys",
    overview: "A group of vigilantes set out to take down corrupt superheroes.",
    poster_path: "/stTEycfG9928HYGEISBFaG1ngjM.jpg",
    backdrop_path: "/pWcn1GZp9iS1OWJIGq8zpMFcNpt.jpg",
    vote_average: 8.6,
    genre_ids: [10759, 10765],
    genres: [
      { id: 10759, name: "Action & Adventure" },
      { id: 10765, name: "Sci-Fi & Fantasy" },
    ],
    seasons: [
      {
        id: 930009,
        season_number: 1,
        name: "Season 1",
        episode_count: 8,
        poster_path: "/stTEycfG9928HYGEISBFaG1ngjM.jpg",
      },
    ],
  },
  {
    id: 920010,
    title: "Chernobyl",
    name: "Chernobyl",
    overview: "The story of the 1986 nuclear accident and cleanup efforts.",
    poster_path: "/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg",
    backdrop_path: "/4Qe5nH7wS6e5TRtfob1VJTZUltL.jpg",
    vote_average: 9.4,
    genre_ids: [18, 36],
    genres: [
      { id: 18, name: "Drama" },
      { id: 36, name: "History" },
    ],
    seasons: [
      {
        id: 930010,
        season_number: 1,
        name: "Season 1",
        episode_count: 5,
        poster_path: "/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg",
      },
    ],
  },
];

const parsePathId = (url = "") => {
  const match = url.match(/\/(movie|tv)\/(\d+)/);
  return match ? Number(match[2]) : null;
};

const isTvUrl = (url = "") => url.includes("/tv");

const getListFallback = (url = "") => {
  const pageMatch = url.match(/[?&]page=(\d+)/);
  const page = pageMatch ? Number(pageMatch[1]) : 1;
  let source = isTvUrl(url) ? [...SAMPLE_TV] : [...SAMPLE_MOVIES];

  // Provide a different order depending on the category so they don't look identical
  if (url.includes("/popular")) {
    source = source.reverse();
  } else if (url.includes("revenue.desc") || url.includes("/must_watch")) {
    // Must watch (often sorted by revenue or a specific keyword)
    source = [...source.slice(3), ...source.slice(0, 3)];
  } else if (url.includes("vote_count.desc") || url.includes("/top_rated")) {
    // Top Rated
    source = source.sort((a, b) => b.vote_average - a.vote_average);
  } else if (url.includes("/upcoming") || url.includes("/on_the_air")) {
    // Upcoming
    source = [...source.slice(5), ...source.slice(0, 5)];
  }

  // Ensure API data may contain duplicates; make each row unique by movie/tv ID.
  const uniquedSource = [];
  const seenIds = new Set();
  source.forEach((item) => {
    if (item && item.id != null && !seenIds.has(item.id)) {
      seenIds.add(item.id);
      uniquedSource.push(item);
    }
  });

  return {
    page,
    total_pages: 1,
    total_results: uniquedSource.length,
    results: uniquedSource,
  };
};

const getDetailFallback = (url = "") => {
  const id = parsePathId(url);
  const source = isTvUrl(url) ? SAMPLE_TV : SAMPLE_MOVIES;
  return source.find((item) => item.id === id) || source[0];
};

const getSeasonFallback = (url = "") => {
  const seasonMatch = url.match(/\/season\/(\d+)/);
  const seasonNumber = seasonMatch ? Number(seasonMatch[1]) : 1;

  return {
    id: 940000 + seasonNumber,
    name: `Season ${seasonNumber}`,
    season_number: seasonNumber,
    episodes: [
      {
        id: 950000 + seasonNumber * 10 + 1,
        episode_number: 1,
        name: "Offline Episode 1",
        overview: "This is sample episode data shown when TMDB is unavailable.",
        still_path: "/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
      },
      {
        id: 950000 + seasonNumber * 10 + 2,
        episode_number: 2,
        name: "Offline Episode 2",
        overview: "Fallback data keeps the season screen populated without network.",
        still_path: "/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
      },
    ],
  };
};

const createFallbackResponse = (url = "") => {
  if (url.includes("/credits")) {
    return {
      cast: [
        { id: 1, name: "Actor One", character: "Lead Role", profile_path: "/vRlIfLg2n46mG4U8H1WeNttm1a4.jpg" },
        { id: 2, name: "Actor Two", character: "Supporting Role", profile_path: "/lWbX2N1vyl8GFTFceG1o2j6ZfD7.jpg" },
      ],
      crew: [
        { id: 3, name: "Director One", job: "Director", profile_path: null }
      ],
    };
  }

  if (url.includes("/images")) {
    return {
      backdrops: [
        { file_path: "/s7P2v2t44zhots1HseovclL4CeC.jpg" },
        { file_path: "/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg" },
        { file_path: "/xJHokMbljvjANYikOuVl8ySeUYc.jpg" },
      ],
      posters: [
        { file_path: "/q6725aR8Zs4IwsUuu7F8N6KzvJv.jpg" },
        { file_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
        { file_path: "/gEU2QniY6khSIx1TNke+UW+0vID.jpg" },
      ],
      profiles: [],
    };
  }

  if (url.includes("/videos")) {
    return {
      results: [
        { key: "dQw4w9WgXcQ", name: "Trailer", type: "Trailer", site: "YouTube" }
      ],
    };
  }

  if (url.includes("/recommendations")) {
    return getListFallback(url);
  }

  if (url.includes("/search/")) {
    return getListFallback(url);
  }

  if (url.includes("/season/")) {
    return getSeasonFallback(url);
  }

  if (url.includes("/tv") || url.includes("/movie") || url.includes("/discover")) {
    if (url.match(/\/(popular|upcoming|on_the_air|top_rated)/) || url.includes("/discover")) {
      return getListFallback(url);
    }

    return getDetailFallback(url);
  }

  return { results: [] };
};

const reportNetworkIssueOnce = () => {
  if (!networkWarningShown) {
    networkWarningShown = true;
    console.warn("Network unavailable. Showing cached/empty data.");
  }
};

export const request = async (url) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    handleErrors(response);
    return await response.json();
  } catch (error) {
    reportNetworkIssueOnce();
    return createFallbackResponse(url);
  } finally {
    clearTimeout(timeoutId);
  }
};

const handleErrors = (response) => {
  if (!response.ok) throw Error(response.statusText);
  return response;
};

const dedupePayload = (payload) => {
  if (!Array.isArray(payload)) return payload;
  return payload.map((section) => {
    if (!section || !Array.isArray(section.results)) return section;
    const unique = Array.from(
      new Map(section.results.map((item, index) => [item?.id != null ? item.id : `auto-${index}`, item])).values()
    );
    return { ...section, results: unique };
  });
};

export const requestMovieScreen = (callback, err) => {
  return Promise.all([
    request(getPopularMoviesUrl()),
    request(getTopRatedMoviesUrl()),
    request(getMustWatchMoviesUrl()),
    request(getUpcomingMoviesUrl()),
  ])
    .then((values) => callback(dedupePayload(values)))
    .catch(err);
};

export const requestTVShowScreen = (callback, err) => {
  return Promise.all([
    request(getPopularTVShowUrl()),
    request(getTopRatedTVShowUrl()),
    request(getMustWatchTVShowUrl()),
    request(getOnTheAirTVShowUrl()),
  ])
    .then((values) => callback(dedupePayload(values)))
    .catch(err);
};

export const requestMovieDetailScreen = (id, callback) => {
  return Promise.all([
    request(getMovieDetailUrl(id)),
    request(getMovieCreditUrl(id)),
    request(getMovieImageUrl(id)),
    request(getMovieVideoUrl(id)),
    request(getMovieRecommendationsUrl(id)),
  ])
    .then((values) => callback(values))
    .catch((error) => console.log(error));
};

export const requestTvDetailScreen = (id, callback) => {
  return Promise.all([
    request(getTvShowDetailUrl(id)),
    request(getTvShowCreditUrl(id)),
    request(getTvShowImageUrl(id)),
    request(getTvShowVideoUrl(id)),
    request(getTvShowRecommendationsUrl(id)),
  ])
    .then((values) => callback(values))
    .catch((error) => console.log(error));
};

export const requestSearchMovie = async (keyword) => {
  return await request(getSearchMovieUrl(keyword));
};

export const requestSearchTv = async (keyword) => {
  return await request(getSearchTvUrl(keyword));
};
