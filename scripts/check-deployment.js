const hre = require("hardhat");

/**
 * Quick script to check if contract is deployed and get its address
 */
async function main() {
    console.log("🔍 Checking deployed contract...\n");
    
    try {
        // The default Hardhat first deployed contract address
        const defaultAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
        
        // Check if contract exists at this address
        const code = await hre.ethers.provider.getCode(defaultAddress);
        
        if (code === "0x") {
            console.log("❌ No contract found at default address:", defaultAddress);
            console.log("\n🔧 You need to deploy the contract first:");
            console.log("   npx hardhat run scripts/deploy.js --network localhost");
        } else {
            console.log("✅ Contract found at address:", defaultAddress);
            console.log("✅ Contract code length:", (code.length - 2) / 2, "bytes");
            
            // Try to interact with the contract
            const PropertyListing = await hre.ethers.getContractFactory("PropertyListing");
            const contract = PropertyListing.attach(defaultAddress);
            
            try {
                const owner = await contract.platformOwner();
                const totalProperties = await contract.getTotalPropertiesCount();
                
                console.log("\n📋 Contract Details:");
                console.log("   Platform Owner:", owner);
                console.log("   Total Properties:", totalProperties.toString());
                console.log("\n✅ Contract is working correctly!");
                console.log("🎯 Use this address in frontend/js/app.js:", defaultAddress);
            } catch (error) {
                console.log("❌ Contract exists but can't read data:", error.message);
            }
        }
    } catch (error) {
        console.error("❌ Error checking contract:", error.message);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });