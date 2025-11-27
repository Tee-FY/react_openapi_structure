const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const environment = process.argv[2] || "local";

const API_SPECS = {
  local: "https://localhost:7001/swagger/v1/swagger.json",
  prod: "https://salescall.greenstem.com.my/swagger/v1/swagger.json",
};

const apiUrl = API_SPECS[environment];

if (!apiUrl) {
  console.error(`Invalid environment: ${environment}`);
  process.exit(1);
}

console.log(`🚀 Generating API client for ${environment} environment...`);
console.log(`📡 Fetching OpenAPI spec from: ${apiUrl}`);

try {
  // Download the OpenAPI spec
  const specFile = "salescall-api-v1.json";
  console.log(`📥 Downloading spec to ${specFile}...`);

  const curlCommand = `curl -k "${apiUrl}" -o ${specFile}`;
  execSync(curlCommand, { stdio: "inherit" });

  // Verify file was downloaded
  if (!fs.existsSync(specFile)) {
    throw new Error("Failed to download OpenAPI spec");
  }

  // Generate the API client using typescript-fetch generator
  console.log("🔧 Generating TypeScript API client with services...");
  console.log("📦 Using OpenAPI Generator v7.10.0...");

  // Use npx without version to use the installed package
  const generateCommand = `npx @openapitools/openapi-generator-cli generate -i ${specFile} -g typescript-fetch -o ./src/api --additional-properties=supportsES6=true,typescriptThreePlus=true,useSingleRequestParameter=true,withInterfaces=true`;

  execSync(generateCommand, { stdio: "inherit" });

  console.log("✅ API client generated successfully!");
  console.log("📦 Generated files are in ./src/api directory");
  console.log("🔧 Generated service classes with all API endpoints");

  // Clean up
  console.log("🧹 Cleaning up temporary files...");
  if (fs.existsSync(specFile)) {
    fs.unlinkSync(specFile);
  }
} catch (error) {
  console.error("❌ Error generating API client:", error.message);
  process.exit(1);
}
