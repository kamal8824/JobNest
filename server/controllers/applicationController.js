
const Application = require('../models/Application')
const Job = require('../models/Job')
const User = require('../models/User')

const createApplication = async (req, res) => {
  try {
    const { jobId, phone, resume } = req.body

    if (!jobId || !phone || !resume) {
      return res.status(400).json({
        message: 'All fields are required',
      })
    }

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const job = await Job.findById(jobId)

    if (!job) {
      return res.status(404).json({ message: 'Job not found' })
    }

    const application = await Application.create({
      jobId: job._id,
      applicantId: user._id,
      jobTitle: job.title,
      name: user.name,
      email: user.email,
      phone,
      resume,
    })

    res.status(201).json({
      message: 'Application submitted successfully',
      application,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getCompanyApplications = async (req, res) => {
  try {
    const jobs = await Job.find({
      postedBy: req.user.id,
    }).select('_id')

    const jobIds = jobs.map((job) => job._id)

    const applications = await Application.find({
      jobId: { $in: jobIds },
    }).sort({ createdAt: -1 })

    res.status(200).json(applications)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicantId: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json(applications)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createApplication,
  getCompanyApplications,
  getMyApplications,
}
