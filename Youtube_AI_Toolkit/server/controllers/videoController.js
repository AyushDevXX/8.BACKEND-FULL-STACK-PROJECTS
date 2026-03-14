import { response } from "express"
import { getVideoId } from "../utils/helper.js"
import axios from "axios"
import { GoogleGenAI } from "@google/genai"
import dotenv from "dotenv"
dotenv.config()

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

// controller for getting youtube Analytics
export const getVideoAnalytics = async (req, res, next) => {
    const { url } = req.body

    try {
        const videoId = getVideoId(url)

        if (!videoId) {
            return res.status(400).json({ error: "Invalid URL" })
        }

        // 1. getting the video details
        const videoResp = await axios.get("https://www.googleapis.com/youtube/v3/videos", {
            params: {
                id: videoId,
                part: "snippet,statistics,contentDetails,topicDetails",
                key: process.env.YOUTUBE_API_KEY,
            },
        });
        if (videoResp.data.items.length === 0) {
            return res.status(404).json({ error: "Video not found" })
        }
        const video = videoResp.data.items[0]


        // 2. Get channel details
        const channelId = video.snippet.channelId
        const channelResp = await axios.get("https://www.googleapis.com/youtube/v3/channels", {
            params: {
                id: channelId,
                part: "snippet,statistics,brandingSettings,contentDetails",
                key: process.env.YOUTUBE_API_KEY,
            },
        })
        const channel = channelResp.data.items[0]


        // 3. Get recent videos (from uploads playlist)
        const uploadsPlaylistId = channel.contentDetails.relatedPlaylists.uploads
        const recentResp = await axios.get("https://www.googleapis.com/youtube/v3/playlistItems", {
            params: {
                playlistId: uploadsPlaylistId,
                part: "snippet,contentDetails",
                maxResults: 4, // 4 recent videos
                key: process.env.YOUTUBE_API_KEY,
            },
        })

        // Map recent videos
        const recentVideos = recentResp.data.items.map(item => ({
            videoId: item.contentDetails.videoId,
            title: item.snippet.title,
            publishedAt: item.contentDetails.videoPublishedAt,
            thumbnail: item.snippet.thumbnails?.high?.url,
            url: `https://www.youtube.com/watch?v=${item.contentDetails.videoId}`,
        }))

        // 4. Fetch stats for all recent videos
        const videoIds = recentVideos.map(v => v.videoId).join(",")
        const statsResp = await axios.get("https://www.googleapis.com/youtube/v3/videos", {
            params: {
                id: videoIds,
                part: "statistics",
                key: process.env.YOUTUBE_API_KEY,
            },
        })

        // Merge stats into recentVideos & calculate insights
        let totalViews = 0, totalLikes = 0, totalComments = 0;
        let bestVideo = { views: 0 }

        const detailedRecentVideos = recentVideos.map(v => {
            const stats = statsResp.data.items.find(item => item.id === v.videoId)?.statistics || {}
            const views = parseInt(stats.viewCount || 0)
            const likes = parseInt(stats.likeCount || 0)
            const comments = parseInt(stats.commentCount || 0)

            totalViews += views
            totalLikes += likes
            totalComments += comments

            if (views > bestVideo.views) {
                bestVideo = { ...v, views, likes, comments }
            }

            const engagementRate = ((likes + comments) / (views || 1)) * 100

            return {
                ...v,
                stats: {
                    views,
                    likes,
                    comments,
                    engagementRate: `${engagementRate.toFixed(2)}%`
                }
            }
        })

        const avgViews = Math.round(totalViews / recentVideos.length)
        const avgLikes = Math.round(totalLikes / recentVideos.length)
        const avgComments = Math.round(totalComments / recentVideos.length)
        const avgEngagementRate = ((totalLikes + totalComments) / (totalViews || 1)) * 100

        return res.status(200).json({
            success: true,
            message: "data fetched successfully.....",
            data: {
                video: {
                    publishedAt: video.snippet.publishedAt,
                    title: video.snippet.title,
                    description: video.snippet.description,
                    thumbnails: video.snippet.thumbnails,
                    channelTitle: video.snippet.channelTitle,
                    tags: video.snippet.tags || [],
                    defaultLanguage: video.snippet.defaultLanguage || null,
                    categoryId: video.snippet.categoryId,
                    stats: video.statistics,
                    duration: video.contentDetails.duration,
                    topics: video.topicDetails?.topicCategories || [],
                },
                channel: {
                    title: channel.snippet.title,
                    description: channel.snippet.description,
                    country: channel.snippet.country || null,
                    publishedAt: channel.snippet.publishedAt,
                    thumbnails: channel.snippet.thumbnails,
                    banner: channel.brandingSettings?.image?.bannerExternalUrl || null,
                    subscribers: channel.statistics.subscriberCount,
                    hiddenSubscribers: channel.statistics.hiddenSubscriberCount,
                    totalViews: channel.statistics.viewCount,
                    totalVideos: channel.statistics.videoCount,
                },
                recentVideos: detailedRecentVideos,
                insights: {
                    avgViewsPerVideo: avgViews,
                    avgLikesPerVideo: avgLikes,
                    avgCommentsPerVideo: avgComments,
                    avgEngagementRate: `${avgEngagementRate.toFixed(2)}%`,
                    bestPerformingVideo: bestVideo
                }
            },
        })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getAiSummary = async (req, res, next) => {

    const channelDataObj = req.body
    try {
        const jsonString = JSON.stringify(channelDataObj, null, 2);

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            config: {
                systemInstruction: `You are an expert content analyst and summarizer. 
                                    You will receive YouTube channel data in JSON format. 
                                    Please read the data carefully and provide a concise, engaging,
                                    and professional summary highlighting the channel's strengths,
                                    main topics, audience reach, and unique features.
                                    
                                    strictly give the channel analytics summary on the basis of the JSON that you will receive
                                    `
            },
            contents: [
                { type: "text", text: `${jsonString}` }
            ]
        });

        const aiSummary = response.text || "summary not available...";

        return res.status(200).json({
            success: true,
            message: "summary fetched successfully",
            aiSummary: aiSummary
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: error.message })
    }
}



export const getTrendingVideosByCategory = async (req, res) => {
    const { country, category } = req.body;

    const categoryObj = {
        "film & animation": 1,
        "autos & vehicles": 2,
        "music": 10,
        "pets & animals": 15,
        "sports": 17,
        "short movies": 18,
        "travel & events": 19,
        "gaming": 20,
        "videoblogging": 21,
        "people & blogs": 22,
        "comedy": 23,
        "entertainment": 24,
        "news & politics": 25,
        "howto & style": 26,
        "education": 27,
        "science & technology": 28,
        "nonprofits & activism": 29,
        "movies": 30,
        "anime/animation": 31,
        "action/adventure": 32,
        "classics": 33,
        "documentary": 35,
        "drama": 36,
        "family": 37,
        "foreign": 38,
        "horror": 39,
        "sci-fi/fantasy": 40,
        "thriller": 41,
        "shorts": 42,
        "shows": 43,
        "trailers": 44
    };

    const regionCode = country;
    const categoryId = categoryObj[category?.toLowerCase()];

    if (!categoryId) {
        return res.status(400).json({ success: false, error: "Invalid category name" });
    }

    try {
        const response = await axios.get("https://www.googleapis.com/youtube/v3/videos", {
            params: {
                part: "snippet,statistics",
                chart: "mostPopular",
                regionCode,
                videoCategoryId: categoryId,
                maxResults: 10,
                key: process.env.YOUTUBE_API_KEY
            }
        });

        const trendingVideos = response.data.items.map(video => ({
            videoId: video.id,
            title: video.snippet.title,
            channelTitle: video.snippet.channelTitle,
            publishedAt: video.snippet.publishedAt,
            thumbnails: video.snippet.thumbnails,
            views: video.statistics.viewCount,
            likes: video.statistics.likeCount,
            comments: video.statistics.commentCount,
            url: `https://www.youtube.com/watch?v=${video.id}`
        }));

        return res.status(200).json({
            success: true,
            message: `Trending videos fetched for category ID ${categoryId}`,
            data: trendingVideos
        });

    } catch (error) {
        console.error("Error fetching trending videos:", error.message);
        return res.status(500).json({ success: false, error: "Failed to fetch trending videos" });
    }
};





