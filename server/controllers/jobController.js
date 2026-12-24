const Job = require('../models/Job')
const User = require('../models/User')

const createJob = async (req, res) => {
  try {
    const {
      title,
      location,
      salary,
      type,
      description,
      requirements,
    } = req.body

    if (!title || !location || !salary || !type || !description) {
      return res.status(400).json({
        message: 'Please fill all required fields',
      })
    }

    const companyUser = await User.findById(req.user.id)

    if (!companyUser || companyUser.role !== 'company') {
      return res.status(403).json({
        message: 'Company account not found',
      })
    }

    const job = await Job.create({
      title,
      company: companyUser.companyName,
      location,
      salary,
      type,
      description,
      requirements,
      postedBy: companyUser._id,
    })

    res.status(201).json({
      message: 'Job posted successfully',
      job,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 })

    res.status(200).json(jobs)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
const updateJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      {
        _id: req.params.id,
        postedBy: req.user.id,
      },
      req.body,
      { new: true, runValidators: true }
    )

    if (!job) {
      return res.status(404).json({ message: 'Job not found' })
    }

    res.json({ message: 'Job updated successfully', job })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      postedBy: req.user.id,
    })

    if (!job) {
      return res.status(404).json({ message: 'Job not found' })
    }

    res.json({ message: 'Job deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)

    if (!job) {
      return res.status(404).json({ message: 'Job not found' })
    }

    res.status(200).json(job)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      postedBy: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json(jobs)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const adminDeleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id)

    if (!job) {
      return res.status(404).json({ message: 'Job not found' })
    }

    res.json({ message: 'Job removed by admin successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = { createJob, getJobs, updateJob, deleteJob, getJobById, getMyJobs, adminDeleteJob }