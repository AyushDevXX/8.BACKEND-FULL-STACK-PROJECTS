import React from 'react';
import { useState, useEffect } from 'react';
import { useRef } from 'react';
import axios from "axios"
import { toast } from "react-toastify"
import { AnalyticLoader, SummaryLoader } from '../components/layout/Loaders';
import StatCard from '../components/shared/StatCard';
import VideoCard from '../components/shared/VideoCard';
import StreamingComponent from '../components/shared/StreamingComponent';
import Navbar from '../components/shared/Navbar';

const Home = () => {

  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [analyticsData, setAnalyticsData] = useState(null);

  const [isSummaryLoading, setIsSummaryLoading] = useState(false)
  const [aiSummary, setAiSummary] = useState("")

  console.log(aiSummary)
  // console.log(isLoading)
  // console.log(dataLoaded)
  // console.log(analyticsData)

  const containerRef = useRef(null);

  useEffect(() => {
    // जब messages update हों, नीचे scroll कर दो
    if (containerRef.current) {
      // containerRef.current.scrollTop = containerRef.current.scrollHeight;
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [aiSummary, analyticsData]);


  const handleDataFetch = async (e) => {
    e.preventDefault();

    if (!videoUrl.trim()) {
      toast.error("Please enter a valid YouTube URL")
      return
    }
    try {
      setAiSummary("")
      setIsLoading(true)
      setDataLoaded(false)

      const url = `http://localhost:3000/api/video/stats`
      const postData = {
        url: videoUrl.trim()
      }
      const { data } = await axios.post(url, postData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        }
      })

      if (data.success) {
        setAnalyticsData(data.data)
        setDataLoaded(true)
        toast.success(data.message)
        // setVideoUrl("")
      }
    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      setIsLoading(false)
    }
  }


  const fetchAiSummary = async (e) => {
    e.preventDefault()
    try {
      const obj = analyticsData;
      const url = `http://localhost:3000/api/video/summary`

      setIsSummaryLoading(true)
      const response = await axios.post(url, obj, {
        withCredentials: true,
        Headers: {
          "Content-Type": "application/json"
        }
      })

      const data = response.data;

      if (data.success) {
        const summary = data.aiSummary;
        setAiSummary(summary)
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.response.data.message)
    } finally {
      setIsSummaryLoading(false)
    }
  }


  return (
    <div ref={containerRef} className='h-screen w-screen overflow-y-auto'>
      <main className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pb-10 overflow-y-auto">
        <Navbar />

        {/* Header */}
        <header className="w-full py-16 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 drop-shadow-md tracking-tight text-center motion-preset-fade">
            Get Video Analytics
          </h1>
        </header>

        {/* Input Section */}
        <section className="w-full max-w-3xl mx-auto px-6 py-12 bg-slate-900 rounded-xl shadow-md shadow-cyan-200">
          <form onSubmit={handleDataFetch} className="flex flex-col sm:flex-row items-center gap-4">
            <input
              value={videoUrl}
              onChange={(e) => { setVideoUrl(e.target.value) }}
              type="text"
              placeholder="Enter a YouTube video URL..."
              className="flex-1 bg-gray-900 text-white border border-gray-700 placeholder-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition w-full"
            />
            <button
              type="submit"
              className="bg-cyan-500 hover:bg-violet-500 hover:scale-110 hover:shadow-md hover:shadow-cyan-300 transition-transform text-white font-semibold px-6 py-3 rounded-lg w-full sm:w-auto"
            >
              Analyze
            </button>
          </form>

          <p className="text-sm text-blue-400 font-semibold mt-4 text-center sm:text-left">
            Example: youtube.com/watch?v=abc123
          </p>
        </section>

        {/* display content */}

        {
          isLoading && (
            <AnalyticLoader />
          )
        }

        {
          dataLoaded && analyticsData && (
            <div className="w-full mx-auto mt-10 px-6 py-8 bg-gray-950 rounded-xl shadow-lg
        flex flex-col gap justify-center  items-center motion-preset-fade motion-ease-in-out motion-duration-500">

              {/* channel logo and thumbnail */}
              <div className="w-full p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex items-center gap-12 shadow-violet-400">
                <img
                  src={analyticsData?.channel.thumbnails.default.url}
                  alt="Channel Thumbnail"
                  className="w-20 h-20 rounded-full object-cover border border-cyan-400 shadow-md shadow-cyan-200"
                />
                <div className="text-2xl sm:text-3xl font-extrabold text-gray-100 tracking-wide drop-shadow-md">
                  {analyticsData?.channel.title}
                </div>
              </div>

              {/* video analytics data */}
              <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-3 mt-8">Video Analytics</h2>
              <div className="min-h-[10rem] w-full p-4 border border-black bg-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-xl shadow-md shadow-violet-400">
                <StatCard label={"PublishedAt"} value={analyticsData?.video.publishedAt} />
                <StatCard label={"Title"} value={analyticsData?.video.title} />
                <StatCard label={"View Count"} value={analyticsData?.video.stats.viewCount} />
                <StatCard label={"Likes Count"} value={analyticsData?.video.stats.likeCount} />
                <StatCard label={"Comments Count"} value={analyticsData?.video.stats.commentCount} />
              </div>

              {/* video analytics data */}
              <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-3 mt-8">Channel Analytics</h2>
              <div className="min-h-[10rem] w-full p-4 border border-black bg-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-xl shadow-md shadow-violet-400">
                <StatCard label={"Title"} value={analyticsData?.channel.title} />
                <StatCard label={"Subscribers"} value={analyticsData?.channel.subscribers} />
                <StatCard label={"Total Views"} value={analyticsData?.channel.totalViews} />
                <StatCard label={"Total Videos"} value={analyticsData?.channel.totalVideos} />
              </div>

              {/* video analytics data */}
              <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-3 mt-8">Channel Insights</h2>
              <div className="min-h-[10rem] w-full p-4 border border-black bg-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-xl shadow-md shadow-violet-400">
                <StatCard label={"Avg Views Per Video"} value={analyticsData?.insights.avgViewsPerVideo} />
                <StatCard label={"Avg Likes Per Video"} value={analyticsData?.insights.avgLikesPerVideo} />
                <StatCard label={"Avg Comments Per Video"} value={analyticsData?.insights.avgCommentsPerVideo} />
                <StatCard label={"Avg Engagement Rate"} value={analyticsData?.insights.avgEngagementRate} />
              </div>

              {/* Recent Videos */}
              <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-2 mt-8">Recent videos from {analyticsData?.channel.title}</h2>
              <div className="w-full p-4 bg-gray-700 shadow-md shadow-violet-400">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {analyticsData?.recentVideos.map((video) => (
                    <VideoCard key={video.videoId} video={video} />
                  ))}
                </div>
              </div>
            </div>
          )
        }

        {/* summarize the analysis section */}
        {
          dataLoaded && (
            <div className='h-[5rem] w-[23vw] mx-auto flex justify-center items-center bg-gray-950 mb-10 mt-8 border-black rounded-2xl shadow-md shadow-violet-800'>
              <button onClick={fetchAiSummary} className="bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-2xl shadow-sm hover:bg-indigo-500 hover:scale-105 transition-transform duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-400">
                Click Here to Summarize Analysis
              </button>
            </div>
          )
        }

        {/* display ai summary data */}
        {
          isSummaryLoading ? (
            <div>
              <SummaryLoader />
            </div>
          ) : (
            aiSummary && (
              <div className='mb-9 mt-5 min-h-0 w-[90vw] mx-auto bg-gray-950 p-5 rounded-2xl'>
                <StreamingComponent text={aiSummary} />
              </div>
            )
          )
        }

      </main>
    </div>
  );
};

export default Home;
