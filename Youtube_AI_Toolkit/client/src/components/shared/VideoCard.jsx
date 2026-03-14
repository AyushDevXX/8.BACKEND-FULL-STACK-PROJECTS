const VideoCard = ({ video }) => {
  const {
    title,
    url,
    thumbnail,
    stats: { views, likes, comments, engagementRate },
    publishedAt,
  } = video;

  const formattedDate = new Date(publishedAt).toLocaleDateString();

  return (
    <div className="bg-slate-900 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <a href={url} target="_blank" rel="noopener noreferrer">
        <img src={thumbnail} alt={title} className="w-full h-48 object-cover" />
      </a>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-white">{title}</h3>
        <p className="text-sm text-gray-400 mb-1">📅 {formattedDate}</p>
        <p className="text-sm text-gray-400 mb-1">
          👁️ {views.toLocaleString()} | ❤️ {likes.toLocaleString()} | 💬 {comments.toLocaleString()}
        </p>
        <p className="text-sm text-gray-600">📈 Engagement: {engagementRate}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded hover:bg-red-700 transition"
        >
          ▶️ Watch Now
        </a>
      </div>
    </div>
  );
};

export default VideoCard
