import axios from "axios";

export async function analyzeIssue(payload) {
  try {
    const { data } = await axios.post(`${process.env.ML_SERVICE_URL}/analyze`, payload);
    return data;
  } catch (_error) {
    return {
      category: "General",
      severity: "Medium",
      confidence: 0.0
    };
  }
}

