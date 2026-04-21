import Issue from "../models/Issue.js";
import { analyzeIssue } from "../services/mlService.js";

export async function createIssue(req, res) {
  if (!req.user) {
    return res.status(401).json({ message: "Please log in again before reporting an issue." });
  }

  const trimmedPincode = String(req.body.pincode || "").trim();
  const latitude = Number(req.body.latitude);
  const longitude = Number(req.body.longitude);

  if (!req.body.address || !trimmedPincode) {
    return res.status(400).json({ message: "Address and pincode are required" });
  }

  if (!/^\d{6}$/.test(trimmedPincode)) {
    return res.status(400).json({ message: "Pincode must be a 6-digit number" });
  }

  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    return res.status(400).json({ message: "Please select a valid location on the map" });
  }

  const mlAssessment = await analyzeIssue({
    title: req.body.title,
    description: req.body.description
  });

  const issue = await Issue.create({
    reporter: req.user._id,
    title: req.body.title,
    description: req.body.description,
    imageUrl: req.file ? `/uploads/${req.file.filename}` : "",
    location: {
      address: req.body.address,
      pincode: trimmedPincode,
      latitude,
      longitude
    },
    category: mlAssessment.category,
    severity: mlAssessment.severity
  });

  return res.status(201).json(issue);
}

export async function getPublicIssues(_req, res) {
  const issues = await Issue.find()
    .select("title description category severity status location imageUrl")
    .sort({ createdAt: -1 });

  return res.json(issues);
}

export async function getAllIssues(_req, res) {
  const issues = await Issue.find().populate("reporter", "name email").sort({ createdAt: -1 });
  return res.json(issues);
}

export async function getMyIssues(req, res) {
  if (!req.user) {
    return res.status(401).json({ message: "Please log in again." });
  }

  const issues = await Issue.find({ reporter: req.user._id }).sort({ createdAt: -1 });
  return res.json(issues);
}

export async function updateIssueStatus(req, res) {
  const issue = await Issue.findById(req.params.id);

  if (!issue) {
    return res.status(404).json({ message: "Issue not found" });
  }

  issue.status = req.body.status;
  await issue.save();

  const updatedIssue = await Issue.findById(issue._id).populate("reporter", "name email");
  const publicIssue = {
    _id: updatedIssue._id,
    title: updatedIssue.title,
    description: updatedIssue.description,
    imageUrl: updatedIssue.imageUrl,
    location: updatedIssue.location,
    category: updatedIssue.category,
    severity: updatedIssue.severity,
    status: updatedIssue.status
  };

  req.app.get("io").emit("issue:status-updated", publicIssue);
  req.app.get("io").to(`user:${updatedIssue.reporter._id}`).emit("issue:status-notification", {
    issueId: updatedIssue._id,
    title: updatedIssue.title,
    status: updatedIssue.status,
    message: `Your issue "${updatedIssue.title}" is now ${updatedIssue.status.replaceAll("_", " ")}.`,
    updatedAt: updatedIssue.updatedAt
  });

  return res.json(updatedIssue);
}
