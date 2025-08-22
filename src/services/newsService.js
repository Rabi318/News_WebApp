const API_KEY = "4d3a7310c74046f6a0f7a3f78ff6b17e";
const BASE_URL = "https://newsapi.org/v2";

export const fetchTopHeadlines = async (
  category = "general",
  country = "us",
  page = 1
) => {
  try {
    const res = await fetch(
      `${BASE_URL}/top-headlines?country=${country}&category=${category}&page=${page}&pageSize=12&apiKey=${API_KEY}`
    );
    const data = await res.json();
    return data.articles || []; // ✅ always return array
  } catch (err) {
    console.error("Error fetching headlines:", err);
    return [];
  }
};

export const searchNews = async (query, page = 1) => {
  try {
    const res = await fetch(
      `${BASE_URL}/everything?q=${query}&sortBy=publishedAt&page=${page}&pageSize=12&language=en&apiKey=${API_KEY}`
    );
    const data = await res.json();
    return data.articles || []; // ✅ always return array
  } catch (err) {
    console.error("Error searching news:", err);
    return [];
  }
};
