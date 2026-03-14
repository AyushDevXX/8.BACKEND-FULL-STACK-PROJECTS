import express from "express"
import { isAuthenticated } from "../middlewares/authMiddleware.js"
import { getTrendingVideosByCategory, getVideoAnalytics} from "../controllers/videoController.js"
import { getAiSummary } from "../controllers/videoController.js"

const router = express.Router()

router.post("/stats", isAuthenticated, getVideoAnalytics)
router.post("/summary", isAuthenticated, getAiSummary)

router.post("/trending", isAuthenticated, getTrendingVideosByCategory)

export default router