const NewsCard = ({ article }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={article.urlToImage || "https://via.placeholder.com/400x200"}
        alt={article.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{article.title}</h2>
        <p className="text-gray-600 mb-3">
          {article.description || "No description available."}
        </p>
        <div className="flex justify-between text-sm text-gray-500">
          <span>{article.author || "Unknown Author"}</span>
          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
        </div>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline block mt-3"
        >
          Read More →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
