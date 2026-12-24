const express = require('express')
const router = express.Router()

const {
  createJob,
  getJobs,
  updateJob,
  deleteJob,
  getJobById,
  getMyJobs,
  adminDeleteJob,
} = require('../controllers/jobController')
const { protect, authorize } = require('../middleware/authMiddleware')


router.post('/', protect, authorize('company'), createJob)
router.get('/', getJobs)
router.get('/my-jobs', protect, authorize('company'), getMyJobs)
router.get('/:id', getJobById)


router.put('/:id', protect, authorize('company'), updateJob)
router.delete('/:id', protect, authorize('company'), deleteJob)
router.delete(
  '/admin/:id',
  protect,
  authorize('admin'),
  adminDeleteJob
)

module.exports = router