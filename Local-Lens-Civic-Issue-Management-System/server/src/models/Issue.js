import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    imageUrl: String,
    location: {
      address: {
        type: String,
        required: true
      },
      pincode: {
        type: String,
        required: true
      },
      latitude: {
        type: Number,
        required: true
      },
      longitude: {
        type: Number,
        required: true
      }
    },
    category: {
      type: String,
      default: "General"
    },
    severity: {
      type: String,
      default: "Medium"
    },
    status: {
      type: String,
      enum: ["OPEN", "UNDER_REVIEW", "IN_PROGRESS", "RESOLVED"],
      default: "OPEN"
    }
  },
  {
    timestamps: true
  }
);

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;
