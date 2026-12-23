"use strict";

/**
 * Document retention policies
 *
 * Defines retention periods and document lifecycle rules.
 *
 * Standalone extension foundation.
 * This module is not wired into application routes, storage, or UI.
 */

const definition = Object.freeze({
  key: "document-retention",
  title: "Document retention policies",
  description: "Defines retention periods and document lifecycle rules.",
  requiredFields: ["policyName","retentionDays"]
});

function validate(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return { valid: false, errors: ["A record object is required."] };
  }

  const errors = definition.requiredFields
    .filter((field) => {
      const value = record[field];
      return value === undefined || value === null || value === "";
    })
    .map((field) => field + " is required.");

  return { valid: errors.length === 0, errors };
}

function createRecord(input) {
  const result = validate(input);

  if (!result.valid) {
    return { success: false, errors: result.errors };
  }

  return {
    success: true,
    record: {
      ...input,
      module: definition.key,
      createdAt: new Date().toISOString()
    }
  };
}

module.exports = Object.freeze({
  definition,
  validate,
  createRecord
});
