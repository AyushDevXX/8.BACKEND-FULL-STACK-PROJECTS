import axios from "axios";
import React from "react";
import { toast } from "react-toastify";

const TrendingVideoCard = ({ video, onDataChange, loadingManager }) => {
  const {
    videoId,
    title,
    channelTitle,
    publishedAt,
    thumbnails,
    views,
    likes,
    comments,
    url,
  } = video;


  const getVideoAnalytics = async (url) => {
    loadingManager(true)
    try {
      const postData = { url: url } 

      const { data } = await axios.post("http://localhost:3000/api/video/stats", postData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        }
      })

      if (data.success) {
        toast.success(data.message)
        onDataChange(data.data)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch analytics")
    } finally {
      loadingManager(false)
    }
  }


  return (
    <div
      className="w-full max-w-4xl h-28 flex items-center gap-4 bg-gray-900 rounded-lg p-3"
      style={{ minHeight: "7rem" }}
    >
      {/* Thumbnail with contain and fixed size */}
      <a href={url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 h-full w-48">
        <img
          src={thumbnails.medium.url}
          alt={title}
          className="h-full w-full object-contain rounded-md"
        />
      </a>

      {/* Right side content */}
      <div className="flex flex-col justify-between flex-grow h-full">
        {/* Title */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white font-semibold text-lg line-clamp-2 hover:underline"
          title={title}
        >
          {title}
        </a>

        {/* Likes & Views */}
        <div className="text-gray-400 text-sm flex gap-6">
          <span>👍 Likes: {parseInt(likes).toLocaleString()}</span>
          <span>👁️ Views: {parseInt(views).toLocaleString()}</span>
        </div>

        {/* Get Analytics Button */}
        <button
          className="self-start px-4 py-1 rounded-md bg-violet-600 hover:bg-violet-500 text-white font-medium transition"
          onClick={() => { getVideoAnalytics(url) }}
        >
          Get Analytics
        </button>
      </div>
    </div>
  );
};

export default TrendingVideoCard;
