require("@nomicfoundation/hardhat-toolbox");

/**
 * Minimal Hardhat configuration for BlockEstate
 * - Solidity ^0.8.19
 * - Optimizer enabled
 * - Localhost network (chainId 31337) configured
 *
 * If you plan to use plugins (e.g. hardhat-toolbox), install them and require them here.
 * Example:
 *   npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox ethers
 *   // then: require("@nomicfoundation/hardhat-toolbox");
 **/ module.exports = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
      // accounts: by default Hardhat node provides accounts when using `npx hardhat node`
      // To provide explicit private keys, add: accounts: [ "0x...privateKey" ]
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 400000,
  },
};