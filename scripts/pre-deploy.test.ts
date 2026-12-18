import { expect, test } from "vitest";
import { missingVariables } from "./pre-deploy.mjs";

test("requires names from the example without treating sample values as secrets", () => {
  expect(missingVariables("API_KEY=example\n# OPTIONAL=", "", {})).toEqual([
    "API_KEY",
  ]);
});

test("loads quoted local values and lets the existing environment take precedence", () => {
  expect(
    missingVariables("API_KEY=\nSERVICE_URL=", 'API_KEY="local value"', {
      SERVICE_URL: "https://example.test",
    }),
  ).toEqual([]);
  expect(
    missingVariables("API_KEY=", "API_KEY=local", { API_KEY: " " }),
  ).toEqual(["API_KEY"]);
});

test("allows a project with no required variables", () => {
  expect(missingVariables("# No required variables", "", {})).toEqual([]);
});
