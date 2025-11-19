const NewsCard = ({ news }) => {
  const { title, rating, total_view, author, image_url, category_id } = news;

  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Render star rating
  const renderRating = (ratingNumber) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={`mask mask-star-2 h-4 w-4 ${
              index < ratingNumber ? "bg-yellow-400" : "bg-gray-300"
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({ratingNumber}.0)</span>
      </div>
    );
  };

  return (
    <div className="card card-compact bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
      <figure className="px-6 pt-6">
        <img
          src={image_url}
          alt={author.name}
          className="w-full h-48 object-cover rounded-xl"
        />
      </figure>

      <div className="card-body">
        {/* Category Badge */}
        <div className="flex justify-between items-start mb-2">
          <div className="badge badge-primary badge-outline">
            Category {category_id}
          </div>
          {rating.badge === "trending" && (
            <div className="badge badge-secondary gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M12 7a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z"
                  clipRule="evenodd"
                />
              </svg>
              Trending
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className="card-title text-lg font-bold hover:text-primary transition-colors cursor-pointer">
          {title}
        </h2>

        {/* Rating and Views */}
        <div className="flex items-center justify-between mt-3">
          {renderRating(rating.number)}
          <div className="flex items-center gap-1 text-gray-600">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            <span className="text-sm">{total_view.toLocaleString()}</span>
          </div>
        </div>

        {/* Author and Date */}
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
          <div className="avatar">
            <div className="w-10 h-10 rounded-full">
              <img src={image_url} alt={author.name} />
            </div>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-sm">{author.name}</h4>
            <p className="text-xs text-gray-500">
              {formatDate(author.published_date)}
            </p>
          </div>
          <button className="btn btn-primary btn-sm btn-circle">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

// Example usage with your data

export default NewsCard;
