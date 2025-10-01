const express = require("express");
const router = express.Router();

const {
  getAllJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobs");

// /api/v1/jobs
router
  .route("/")
  .get(getAllJobs) // ✅ GET all jobs
  .post(createJob); // ✅ POST create job

// /api/v1/jobs/:id
router
  .route("/:id")
  .get(getJob) // ✅ GET single job
  .patch(updateJob) // ✅ PATCH update job
  .delete(deleteJob); // ✅ DELETE job

module.exports = router;
