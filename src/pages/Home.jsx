import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NewsList from "../components/NewsList";
import { fetchTopHeadlines, searchNews } from "../services/newsService";
import InfiniteScroll from "react-infinite-scroll-component";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("general");
  const [country, setCountry] = useState("us");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const loadHeadlines = async (
    newCategory = category,
    newCountry = country,
    newPage = 1
  ) => {
    setLoading(true);
    const data = await fetchTopHeadlines(newCategory, newCountry, newPage);
    setArticles(newPage === 1 ? data || [] : [...articles, ...(data || [])]);
    setLoading(false);
  };

  const handleSearch = async (searchQuery, newPage = 1) => {
    setQuery(searchQuery);
    setPage(newPage);
    setLoading(true);
    const data = await searchNews(searchQuery, newPage);
    setArticles(newPage === 1 ? data || [] : [...articles, ...(data || [])]);
    setLoading(false);
  };

  // Infinite scroll loader
  const fetchMoreData = async () => {
    const nextPage = page + 1;
    setPage(nextPage);
    if (query) {
      await handleSearch(query, nextPage);
    } else {
      await loadHeadlines(category, country, nextPage);
    }
  };

  useEffect(() => {
    loadHeadlines();
  }, [category, country]);

  return (
    <div>
      <Navbar
        onCategoryChange={(cat) => {
          setCategory(cat);
          setPage(1);
          loadHeadlines(cat, country, 1);
        }}
        onSearch={(searchTerm) => handleSearch(searchTerm, 1)}
        onCountryChange={(c) => {
          setCountry(c);
          setPage(1);
          loadHeadlines(category, c, 1);
        }}
      />

      {loading && articles.length === 0 ? (
        <p className="text-center text-gray-600 mt-10">Loading...</p>
      ) : (
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={true} // NewsAPI doesn't give total count, keep true until response is empty
          loader={
            <p className="text-center text-gray-600 mt-5">Loading more...</p>
          }
        >
          <NewsList articles={articles} />
        </InfiniteScroll>
      )}
    </div>
  );
};

export default Home;
