const hre = require("hardhat");

async function main() {
    console.log("🔍 Checking contract data...\n");
    
    try {
        const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
        
        // Get contract instance
        const PropertyListing = await hre.ethers.getContractFactory("PropertyListing");
        const contract = PropertyListing.attach(contractAddress);
        
        // Check basic contract info
        console.log("📋 Contract Status:");
        const owner = await contract.platformOwner();
        const totalCount = await contract.getTotalPropertiesCount();
        
        console.log("   Platform Owner:", owner);
        console.log("   Total Properties Ever Listed:", totalCount.toString());
        
        // Get all properties (for sale)
        const forSaleProperties = await contract.getAllProperties();
        console.log("   Properties Currently For Sale:", forSaleProperties.length);
        
        if (totalCount.toString() === "0") {
            console.log("\n💡 No properties have been listed yet!");
            console.log("   This is why 'Failed to load properties' appears.");
            console.log("   You need to:");
            console.log("   1. Register a realtor first");
            console.log("   2. Use that realtor account to list a property");
        } else {
            console.log("\n🏠 Properties found:");
            for (let i = 0; i < forSaleProperties.length; i++) {
                const prop = forSaleProperties[i];
                console.log(`   Property ${prop.propertyId}:`);
                console.log(`     Address: ${prop.physicalAddress}`);
                console.log(`     Price: ${hre.ethers.formatEther(prop.price)} ETH`);
                console.log(`     Owner: ${prop.owner}`);
                console.log(`     For Sale: ${prop.isForSale}`);
            }
        }
        
        console.log("\n🎯 Next steps:");
        console.log("   1. Connect to the app with the Platform Owner account");
        console.log("   2. Register a realtor in the Admin section");
        console.log("   3. Switch to the realtor account and list a property");
        
    } catch (error) {
        console.error("❌ Error:", error.message);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});