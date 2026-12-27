module.exports = {
  globalSetup: "<rootDir>/tests/jest.globalSetup.js",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    "^~/(.*)$": "<rootDir>/$1",
  },
  moduleFileExtensions: ["js", "json", "ts"],
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  testPathIgnorePatterns: [
    "/node_modules/",
    "<rootDir>/tests/e2e/",
    "<rootDir>/.claude/",
  ],
  modulePathIgnorePatterns: [
    "<rootDir>/(\\.cache|\\.delta|\\.nuxt|\\.output|coverage|dist|test-results)/",
  ],
  maxWorkers: 4,
  collectCoverageFrom: [
    "<rootDir>/utils/transformChatData.js",
    "<rootDir>/utils/social/cardData.js",
    "<rootDir>/utils/social/shareLink.js",
    "<rootDir>/utils/social/analysisSnapshot.js",
    "<rootDir>/utils/courtEvidence.js",
  ],
};
