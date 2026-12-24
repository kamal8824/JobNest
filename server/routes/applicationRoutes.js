
const express = require('express')
const router = express.Router()

const {
  createApplication,
  getCompanyApplications,
  getMyApplications,
} = require('../controllers/applicationController')

const { protect, authorize } = require('../middleware/authMiddleware')

// Jobseeker submits an application
router.post(
  '/',
  protect,
  authorize('jobseeker'),
  createApplication
)

// Company views applications for its jobs
router.get(
  '/company',
  protect,
  authorize('company'),
  getCompanyApplications
)

// Jobseeker views their own applications
router.get(
  '/my-applications',
  protect,
  authorize('jobseeker'),
  getMyApplications
)

module.exports = router
