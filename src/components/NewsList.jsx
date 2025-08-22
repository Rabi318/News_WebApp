import NewsCard from "./NewCard";

const NewsList = ({ articles }) => {
  if (!articles || articles.length === 0) {
    return (
      <p className="text-center text-gray-600 mt-10">No articles found.</p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 p-6">
      {articles.map((article, idx) => (
        <NewsCard key={idx} article={article} />
      ))}
    </div>
  );
};

export default NewsList;
