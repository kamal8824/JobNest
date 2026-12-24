
const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema(
  {
    jobId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Job',
  required: true,
},
    jobTitle: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    resume: {
      type: String,
      required: true,
    },
    applicantId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'User',
  required: true,
},
  },
  { timestamps: true }
)

module.exports = mongoose.model('Application', applicationSchema)
