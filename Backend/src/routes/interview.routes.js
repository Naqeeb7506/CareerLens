const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")

const interviewRouter = express.Router()

const uploadResume = (req, res, next) => {
    upload.single("resume")(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                message: error.message
            })
        }

        next()
    })
}

interviewRouter.post("/", authMiddleware.authUser, uploadResume, interviewController.generateInterViewReportController)
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)

module.exports = interviewRouter
