import React from 'react'
import axios from "axios"
import { useState } from 'react'
import { toast } from "react-toastify"
import TrendingVideoCard from '../components/shared/TrendingVideoCard'
import { AnalyticLoader, LayoutLoader } from '../components/layout/Loaders'
import StatCard from '../components/shared/StatCard'
import VideoCard from '../components/shared/VideoCard'

const TrendVideos = () => {

  const [categoryName, setCategoryName] = useState("")
  const [country, setCountry] = useState("")
  const [trendingVideos, setTrendingVideos] = useState([])
  const [isLoading, setisLoading] = useState(false)

  // console.log(categoryName)
  // console.log(country)
  // console.log(trendingVideos)

  const [analytics, setaAnalytics] = useState(null)
  const [analyticsLoader, setAnalyticsLoader] = useState(false)

  console.log(analytics)
  console.log(analyticsLoader)

  const handleChildAnalyticData = (valueFromChild) => {
    setaAnalytics(valueFromChild)
  }
  const handleLoadingState = (loadingValue) => {
    setAnalyticsLoader(loadingValue)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTrendingVideos([])
    setisLoading(true)
    try {
      const postData = {
        category: categoryName,
        country: country
      }
      const url = `http://localhost:3000/api/video/trending`

      const { data } = await axios.post(url, postData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        }
      })

      if (data.success) {
        toast.success(data?.message)
        setTrendingVideos([...data.data])
        // console.log(data.data)
      }

    } catch (error) {
      console.error("Error fetching trending videos:", error)
      toast.error(error?.response?.data?.message || "Something went wrong!")
    } finally {
      setisLoading(false)
    }
  }

  // ✅ Category options
  const categoryOptions = [
    { label: "Select Category", value: "" },
    { label: "Film & Animation", value: "film & animation" },
    { label: "Autos & Vehicles", value: "autos & vehicles" },
    { label: "Music", value: "music" },
    { label: "Pets & Animals", value: "pets & animals" },
    { label: "Sports", value: "sports" },
    { label: "Short Movies", value: "short movies" },
    { label: "Travel & Events", value: "travel & events" },
    { label: "Gaming", value: "gaming" },
    { label: "Videoblogging", value: "videoblogging" },
    { label: "People & Blogs", value: "people & blogs" },
    { label: "Comedy", value: "comedy" },
    { label: "Entertainment", value: "entertainment" },
    { label: "News & Politics", value: "news & politics" },
    { label: "Howto & Style", value: "howto & style" },
    { label: "Education", value: "education" },
    { label: "Science & Technology", value: "science & technology" },
    { label: "Nonprofits & Activism", value: "nonprofits & activism" },
    { label: "Movies", value: "movies" },
    { label: "Anime/Animation", value: "anime/animation" },
    { label: "Action/Adventure", value: "action/adventure" },
    { label: "Classics", value: "classics" },
    { label: "Documentary", value: "documentary" },
    { label: "Drama", value: "drama" },
    { label: "Family", value: "family" },
    { label: "Foreign", value: "foreign" },
    { label: "Horror", value: "horror" },
    { label: "Sci-Fi/Fantasy", value: "sci-fi/fantasy" },
    { label: "Thriller", value: "thriller" },
    { label: "Shorts", value: "shorts" },
    { label: "Shows", value: "shows" },
    { label: "Trailers", value: "trailers" }
  ]

  // ✅ Country options
  const countryOptions = [
    { label: "Select Country", value: "" },
    { label: "India", value: "IN" },
    { label: "USA", value: "US" },
    { label: "United Kingdom", value: "UK" },
    { label: "Canada", value: "CA" },
    { label: "Australia", value: "AU" },
    { label: "Germany", value: "DE" },
    { label: "France", value: "FR" },
    { label: "Japan", value: "JP" },
    { label: "South Korea", value: "KR" },
    { label: "Brazil", value: "BR" },
    { label: "Russia", value: "RU" },
    { label: "Mexico", value: "MX" },
    { label: "Saudi Arabia", value: "SA" },
    { label: "Indonesia", value: "ID" },
    { label: "South Africa", value: "ZA" },
    { label: "Italy", value: "IT" },
    { label: "Spain", value: "ES" },
    { label: "Nigeria", value: "NG" },
    { label: "Pakistan", value: "PK" },
    { label: "Bangladesh", value: "BD" }
  ]

  return (
    <div className='h-screen w-screen'>
      <div className='h-full w-full flex'>
        {/* trending videos display karenge yaha */}
        <div className='w-1/2 h-full overflow-y-auto bg-slate-900'>
          <div className='sticky top-0 z-10 bg-slate-900 pb-2'>
            <h1 className='text-3xl text-center my-3.5 font-bold text-violet-400'>Trending Videos</h1>

            <div className='w-full h-[6rem] flex justify-center'>
              <form
                onSubmit={handleSubmit}
                className='border-2 rounded-2xl w-[95%] flex justify-center items-center gap-4 px-4 py-3 bg-gradient-to-r from-yellow-100 via-yellow-200 to-red-200 flex-wrap'
              >
                {/* Country Dropdown */}
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className='w-[25%] h-[3rem] rounded-3xl bg-gray-50 px-4 text-gray-700 font-medium border-2 border-gray-400'
                >
                  {countryOptions.map((opt, idx) => (
                    <option key={idx} value={opt.value}>{opt.label}</option>
                  ))}
                </select>

                {/* Category Dropdown */}
                <select
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className='w-[40%] h-[3rem] rounded-3xl bg-gray-50 px-4 text-gray-700 font-medium border-2 border-gray-400'
                >
                  {categoryOptions.map((opt, idx) => (
                    <option key={idx} value={opt.value}>{opt.label}</option>
                  ))}
                </select>

                <button
                  className='py-1.5 px-4 rounded-3xl bg-violet-400 text-lg font-bold transition-all hover:scale-105 hover:bg-violet-300'
                  type='submit'
                >
                  Search
                </button>
              </form>
            </div>
          </div>

          <div className='mt-3.5'>
            {
              isLoading ?
                <LayoutLoader /> : (
                  trendingVideos.map((video) => (
                    <TrendingVideoCard key={video.videoId} video={video} onDataChange={handleChildAnalyticData} loadingManager={handleLoadingState} />
                  ))
                )
            }
          </div>
        </div>

        {/* unka analysis display karenge yaha */}
        <div className='w-1/2 h-full overflow-y-auto bg-gray-950'>

          {
            analyticsLoader ? (
              <AnalyticLoader />
            ) : (
              analytics && (
                <div className="w-full mx-auto mt-10 px-6 py-8 bg-gray-950 rounded-xl shadow-lg
        flex flex-col gap justify-center  items-center motion-preset-fade motion-ease-in-out motion-duration-500">

                  {/* channel logo and thumbnail */}
                  <div className="w-full p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-sm flex items-center gap-12 shadow-violet-400">
                    <img
                      src={analytics?.channel.thumbnails.default.url}
                      alt="Channel Thumbnail"
                      className="w-20 h-20 rounded-full object-cover border border-cyan-400 shadow-md shadow-cyan-200"
                    />
                    <div className="text-2xl sm:text-3xl font-extrabold text-gray-100 tracking-wide drop-shadow-md">
                      {analytics?.channel.title}
                    </div>
                  </div>

                  {/* video analytics data */}
                  <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-3 mt-8">Video Analytics</h2>
                  <div className="min-h-[10rem] w-full p-4 border border-black bg-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-xl shadow-md shadow-violet-400">
                    <StatCard label={"PublishedAt"} value={analytics?.video.publishedAt} />
                    <StatCard label={"Title"} value={analytics?.video.title} />
                    <StatCard label={"View Count"} value={analytics?.video.stats.viewCount} />
                    <StatCard label={"Likes Count"} value={analytics?.video.stats.likeCount} />
                    <StatCard label={"Comments Count"} value={analytics?.video.stats.commentCount} />
                  </div>

                  {/* video analytics data */}
                  <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-3 mt-8">Channel Analytics</h2>
                  <div className="min-h-[10rem] w-full p-4 border border-black bg-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-xl shadow-md shadow-violet-400">
                    <StatCard label={"Title"} value={analytics?.channel.title} />
                    <StatCard label={"Subscribers"} value={analytics?.channel.subscribers} />
                    <StatCard label={"Total Views"} value={analytics?.channel.totalViews} />
                    <StatCard label={"Total Videos"} value={analytics?.channel.totalVideos} />
                  </div>

                  {/* video analytics data */}
                  <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-3 mt-8">Channel Insights</h2>
                  <div className="min-h-[10rem] w-full p-4 border border-black bg-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-xl shadow-md shadow-violet-400">
                    <StatCard label={"Avg Views Per Video"} value={analytics?.insights.avgViewsPerVideo} />
                    <StatCard label={"Avg Likes Per Video"} value={analytics?.insights.avgLikesPerVideo} />
                    <StatCard label={"Avg Comments Per Video"} value={analytics?.insights.avgCommentsPerVideo} />
                    <StatCard label={"Avg Engagement Rate"} value={analytics?.insights.avgEngagementRate} />
                  </div>

                  {/* Recent Videos */}
                  <h2 className="text-center text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-sm tracking-wide mb-2 mt-8">Recent videos from {analytics?.channel.title}</h2>
                  <div className="w-full p-4 bg-gray-700 shadow-md shadow-violet-400">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {analytics?.recentVideos.map((video) => (
                        <VideoCard key={video.videoId} video={video} />
                      ))}
                    </div>
                  </div>
                </div>
              )
            )
          }

        </div>
      </div>
    </div>
  )
}

export default TrendVideos
