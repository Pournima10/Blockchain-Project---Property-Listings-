const hre = require("hardhat");

async function main() {
    console.log("🏠 Adding test properties to the blockchain...\n");
    
    try {
        const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
        
        // Get accounts
        const [owner, realtor1, realtor2] = await hre.ethers.getSigners();
        console.log("👤 Platform Owner:", owner.address);
        console.log("👤 Realtor 1:", realtor1.address);
        console.log("👤 Realtor 2:", realtor2.address);
        
        // Get contract instance
        const PropertyListing = await hre.ethers.getContractFactory("PropertyListing");
        const contract = PropertyListing.attach(contractAddress);
        
        // Register realtors
        console.log("\n🔧 Registering realtors...");
        await contract.connect(owner).registerRealtor(realtor1.address);
        console.log("✅ Registered realtor 1:", realtor1.address);
        
        await contract.connect(owner).registerRealtor(realtor2.address);
        console.log("✅ Registered realtor 2:", realtor2.address);
        
        // Add test properties
        console.log("\n🏡 Adding test properties...");
        
        // Property 1
        await contract.connect(realtor1).listProperty(
            "123 Blockchain Avenue, Crypto City, CA 90210",
            "Beautiful 3-bedroom house with smart contract integration. Features include automated payments, blockchain-verified ownership, and NFT-based property certificates.",
            hre.ethers.parseEther("2.5") // 2.5 ETH
        );
        console.log("✅ Property 1 listed by realtor 1");
        
        // Property 2
        await contract.connect(realtor2).listProperty(
            "456 DeFi Street, Web3 Valley, NY 10001",
            "Modern 2-bedroom condo in the heart of the metaverse district. Includes virtual reality viewing room and cryptocurrency payment acceptance.",
            hre.ethers.parseEther("1.8") // 1.8 ETH
        );
        console.log("✅ Property 2 listed by realtor 2");
        
        // Property 3
        await contract.connect(realtor1).listProperty(
            "789 Smart Contract Lane, Ethereum Heights, TX 73301",
            "Luxury 4-bedroom mansion with built-in mining facility. Solar-powered, energy-efficient, perfect for crypto enthusiasts.",
            hre.ethers.parseEther("5.0") // 5.0 ETH
        );
        console.log("✅ Property 3 listed by realtor 1");
        
        // Property 4 (mark as sold to test filtering)
        await contract.connect(realtor2).listProperty(
            "101 HODL Boulevard, Diamond Hands District, FL 33101",
            "Waterfront property with dock for crypto yacht. Private beach access and built-in hardware wallet vault.",
            hre.ethers.parseEther("3.2") // 3.2 ETH
        );
        console.log("✅ Property 4 listed by realtor 2");
        
        // Mark property 4 as sold
        await contract.connect(realtor2).updatePropertyStatus(4, false);
        console.log("🔄 Property 4 marked as SOLD");
        
        // Check final status
        console.log("\n📊 Final Status:");
        const totalProperties = await contract.getTotalPropertiesCount();
        const forSaleProperties = await contract.getAllProperties();
        
        console.log("   Total Properties Ever Listed:", totalProperties.toString());
        console.log("   Properties Currently For Sale:", forSaleProperties.length);
        
        console.log("\n🎉 Test data added successfully!");
        console.log("💡 Now refresh your frontend and you should see the properties!");
        
        console.log("\n🔑 Account Info for MetaMask:");
        console.log("   Platform Owner Address:", owner.address);
        console.log("   Realtor 1 Address:", realtor1.address);
        console.log("   Realtor 2 Address:", realtor2.address);
        
    } catch (error) {
        console.error("❌ Error adding test properties:", error);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});