const hre = require("hardhat");

/**
 * Deployment script for PropertyListing smart contract
 * This script deploys the contract to the specified network and logs important information
 */
async function main() {
  console.log("🚀 Starting PropertyListing contract deployment...\n");

  // Get the contract factory
  const PropertyListing = await hre.ethers.getContractFactory("PropertyListing");
  
  // Get deployment account information
  const [deployer] = await hre.ethers.getSigners();
  console.log("📋 Deployment Details:");
  console.log("   Deployer address:", deployer.address);
  console.log("   Deployer balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH");
  console.log("   Network:", hre.network.name);
  console.log("   Chain ID:", (await hre.ethers.provider.getNetwork()).chainId);
  console.log("");

  // Deploy the contract
  console.log("⏳ Deploying PropertyListing contract...");
  const propertyListing = await PropertyListing.deploy();
  
  // Wait for deployment to be mined
  await propertyListing.waitForDeployment();
  
  const contractAddress = await propertyListing.getAddress();
  
  console.log("✅ PropertyListing contract deployed successfully!");
  console.log("");
  console.log("📄 Contract Information:");
  console.log("   Contract Address:", contractAddress);
  console.log("   Platform Owner:", await propertyListing.platformOwner());
  console.log("   Transaction Hash:", propertyListing.deploymentTransaction().hash);
  console.log("");
  
  console.log("🔧 Next Steps:");
  console.log("   1. Copy the contract address above");
  console.log("   2. Update the CONTRACT_ADDRESS in frontend/js/app.js");
  console.log("   3. Make sure MetaMask is connected to the Hardhat network");
  console.log("   4. Import accounts from Hardhat node output into MetaMask");
  console.log("   5. Open frontend/index.html in a web browser");
  console.log("");
  
  console.log("💡 Important Notes:");
  console.log("   - The deployer address is automatically set as the Platform Owner");
  console.log("   - Only the Platform Owner can register new realtors");
  console.log("   - Only registered realtors can list properties");
  console.log("   - Contract is now ready for interaction!");
  console.log("");
  
  // Additional deployment verification
  console.log("🔍 Contract Verification:");
  console.log("   Total Properties Count:", await propertyListing.getTotalPropertiesCount());
  console.log("   Contract Size:", (await hre.ethers.provider.getCode(contractAddress)).length / 2 - 1, "bytes");
}

// Execute deployment with error handling
main()
  .then(() => {
    console.log("🎉 Deployment completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Deployment failed:");
    console.error(error);
    process.exit(1);
  });