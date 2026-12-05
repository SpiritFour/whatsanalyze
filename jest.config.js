module.exports = {
  globalSetup: "<rootDir>/tests/jest.globalSetup.js",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    "^~/(.*)$": "<rootDir>/$1",
  },
  moduleFileExtensions: ["js", "json"],
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  testPathIgnorePatterns: ["/node_modules/", "/tests/e2e/", "/.delta/"],
  collectCoverage: true,
  collectCoverageFrom: [
    "<rootDir>/utils/transformChatData.js",
    "<rootDir>/utils/social/cardData.js",
    "<rootDir>/utils/social/shareLink.js",
    "<rootDir>/utils/social/analysisSnapshot.js",
    "<rootDir>/utils/courtEvidence.js",
  ],
};
