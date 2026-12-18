const feature = {
  id: "collaboration-activity",
  name: "Collaboration activity",
  domain: "collaboration",
  description: "Validate collaboration events, actors, resource references, and timestamps.",
  requiredFields: ["eventId", "actorId", "resourceId", "eventType"],
  repository: "Vaultify",
  version: 1
};

function validateFeatureRecord(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return {
      valid: false,
      errors: ["Record must be a non-null object."]
    };
  }

  const errors = [];

  for (const field of feature.requiredFields) {
    if (
      record[field] === undefined ||
      record[field] === null ||
      record[field] === ""
    ) {
      errors.push("Missing required field: " + field);
    }
  }

  if (record.size !== undefined &&
      (!Number.isFinite(record.size) || record.size < 0)) {
    errors.push("size must be a non-negative number.");
  }

  if (record.quotaBytes !== undefined &&
      (!Number.isFinite(record.quotaBytes) || record.quotaBytes < 0)) {
    errors.push("quotaBytes must be a non-negative number.");
  }

  if (record.usedBytes !== undefined &&
      (!Number.isFinite(record.usedBytes) || record.usedBytes < 0)) {
    errors.push("usedBytes must be a non-negative number.");
  }

  if (record.createdAt !== undefined &&
      Number.isNaN(Date.parse(record.createdAt))) {
    errors.push("createdAt must be a valid date.");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

function summarizeFeature(records) {
  const items = Array.isArray(records) ? records : [];
  const validCount = items.filter(
    item => validateFeatureRecord(item).valid
  ).length;

  return {
    feature: feature.id,
    total: items.length,
    valid: validCount,
    invalid: items.length - validCount
  };
}

export { feature, validateFeatureRecord, summarizeFeature };
