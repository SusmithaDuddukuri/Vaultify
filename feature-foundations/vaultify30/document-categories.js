"use strict";

/**
 * Document category registry
 *
 * Defines reusable document categories and classification metadata.
 *
 * Standalone extension foundation.
 * This module is not wired into application routes, storage, or UI.
 */

const definition = Object.freeze({
  key: "document-categories",
  title: "Document category registry",
  description: "Defines reusable document categories and classification metadata.",
  requiredFields: ["categoryName","categoryCode"]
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
