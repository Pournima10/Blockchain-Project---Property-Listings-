const { expect } = require("chai");
const { ethers } = require("hardhat");

/**
 * Comprehensive test suite for PropertyListing smart contract
 * Tests all functionality including edge cases and security features
 */
describe("PropertyListing Contract", function() {
    let PropertyListing, propertyListing;
    let owner, realtor1, realtor2, user1, user2;

    // Setup before each test
    beforeEach(async function() {
        // Get signers
        [owner, realtor1, realtor2, user1, user2] = await ethers.getSigners();

        // Deploy contract
        PropertyListing = await ethers.getContractFactory("PropertyListing");
        propertyListing = await PropertyListing.deploy();
        await propertyListing.deployed();
    });

    describe("Deployment", function() {
        it("Should set the deployer as platform owner", async function() {
            expect(await propertyListing.platformOwner()).to.equal(owner.address);
        });

        it("Should initialize property counter to 0", async function() {
            expect(await propertyListing.propertyCounter()).to.equal(0);
        });

        it("Should have no realtors initially", async function() {
            expect(await propertyListing.isRealtor(realtor1.address)).to.be.false;
            expect(await propertyListing.checkRealtorStatus(realtor1.address)).to.be.false;
        });
    });

    describe("Realtor Registration", function() {
        it("Should allow platform owner to register realtors", async function() {
            await propertyListing.registerRealtor(realtor1.address);
            expect(await propertyListing.isRealtor(realtor1.address)).to.be.true;
        });

        it("Should emit RealtorRegistered event", async function() {
            await expect(propertyListing.registerRealtor(realtor1.address))
                .to.emit(propertyListing, "RealtorRegistered")
                .withArgs(realtor1.address);
        });

        it("Should reject non-owner attempts to register realtors", async function() {
            await expect(
                propertyListing.connect(user1).registerRealtor(realtor1.address)
            ).to.be.revertedWith("PropertyListing: Only platform owner can perform this action");
        });

        it("Should reject registration of zero address", async function() {
            await expect(
                propertyListing.registerRealtor(ethers.constants.AddressZero)
            ).to.be.revertedWith("PropertyListing: Invalid realtor address");
        });

        it("Should reject duplicate realtor registration", async function() {
            await propertyListing.registerRealtor(realtor1.address);
            await expect(
                propertyListing.registerRealtor(realtor1.address)
            ).to.be.revertedWith("PropertyListing: Address is already a registered realtor");
        });
    });

    describe("Property Listing", function() {
        beforeEach(async function() {
            // Register realtor for property listing tests
            await propertyListing.registerRealtor(realtor1.address);
        });

        it("Should allow registered realtors to list properties", async function() {
            const address = "123 Main St, Anytown, USA";
            const description = "Beautiful 3-bedroom house with garden";
            const price = ethers.utils.parseEther("1.5");

            await propertyListing.connect(realtor1).listProperty(address, description, price);

            expect(await propertyListing.propertyCounter()).to.equal(1);
            
            const property = await propertyListing.getProperty(1);
            expect(property.propertyId).to.equal(1);
            expect(property.owner).to.equal(realtor1.address);
            expect(property.physicalAddress).to.equal(address);
            expect(property.description).to.equal(description);
            expect(property.price).to.equal(price);
            expect(property.isForSale).to.be.true;
        });

        it("Should emit PropertyListed event", async function() {
            const address = "123 Main St, Anytown, USA";
            const description = "Beautiful house";
            const price = ethers.utils.parseEther("1.5");

            await expect(
                propertyListing.connect(realtor1).listProperty(address, description, price)
            ).to.emit(propertyListing, "PropertyListed")
             .withArgs(1, realtor1.address, price);
        });

        it("Should reject listing by non-realtors", async function() {
            await expect(
                propertyListing.connect(user1).listProperty("123 Main St", "Nice house", ethers.utils.parseEther("1"))
            ).to.be.revertedWith("PropertyListing: Only registered realtors can perform this action");
        });

        it("Should reject empty physical address", async function() {
            await expect(
                propertyListing.connect(realtor1).listProperty("", "Nice house", ethers.utils.parseEther("1"))
            ).to.be.revertedWith("PropertyListing: Physical address cannot be empty");
        });

        it("Should reject empty description", async function() {
            await expect(
                propertyListing.connect(realtor1).listProperty("123 Main St", "", ethers.utils.parseEther("1"))
            ).to.be.revertedWith("PropertyListing: Description cannot be empty");
        });

        it("Should reject zero price", async function() {
            await expect(
                propertyListing.connect(realtor1).listProperty("123 Main St", "Nice house", 0)
            ).to.be.revertedWith("PropertyListing: Price must be greater than 0");
        });

        it("Should increment property counter correctly", async function() {
            await propertyListing.connect(realtor1).listProperty("Property 1", "First property", ethers.utils.parseEther("1"));
            expect(await propertyListing.propertyCounter()).to.equal(1);

            await propertyListing.connect(realtor1).listProperty("Property 2", "Second property", ethers.utils.parseEther("2"));
            expect(await propertyListing.propertyCounter()).to.equal(2);
        });
    });

    describe("Property Status Updates", function() {
        beforeEach(async function() {
            await propertyListing.registerRealtor(realtor1.address);
            await propertyListing.registerRealtor(realtor2.address);
            await propertyListing.connect(realtor1).listProperty("123 Main St", "Nice house", ethers.utils.parseEther("1.5"));
        });

        it("Should allow property owner to update status", async function() {
            await propertyListing.connect(realtor1).updatePropertyStatus(1, false);
            
            const property = await propertyListing.getProperty(1);
            expect(property.isForSale).to.be.false;
        });

        it("Should emit PropertyStatusUpdated event", async function() {
            await expect(
                propertyListing.connect(realtor1).updatePropertyStatus(1, false)
            ).to.emit(propertyListing, "PropertyStatusUpdated")
             .withArgs(1, false);
        });

        it("Should reject status updates by non-owners", async function() {
            await expect(
                propertyListing.connect(realtor2).updatePropertyStatus(1, false)
            ).to.be.revertedWith("PropertyListing: Only property owner can perform this action");
        });

        it("Should reject status updates for non-existent properties", async function() {
            await expect(
                propertyListing.connect(realtor1).updatePropertyStatus(999, false)
            ).to.be.revertedWith("PropertyListing: Property does not exist");
        });

        it("Should allow relisting sold properties", async function() {
            // Mark as sold
            await propertyListing.connect(realtor1).updatePropertyStatus(1, false);
            let property = await propertyListing.getProperty(1);
            expect(property.isForSale).to.be.false;

            // Relist
            await propertyListing.connect(realtor1).updatePropertyStatus(1, true);
            property = await propertyListing.getProperty(1);
            expect(property.isForSale).to.be.true;
        });
    });

    describe("Property Retrieval", function() {
        beforeEach(async function() {
            await propertyListing.registerRealtor(realtor1.address);
            await propertyListing.registerRealtor(realtor2.address);
            
            // List multiple properties
            await propertyListing.connect(realtor1).listProperty("Property 1", "First property", ethers.utils.parseEther("1"));
            await propertyListing.connect(realtor2).listProperty("Property 2", "Second property", ethers.utils.parseEther("2"));
            await propertyListing.connect(realtor1).listProperty("Property 3", "Third property", ethers.utils.parseEther("3"));
            
            // Mark one as sold
            await propertyListing.connect(realtor2).updatePropertyStatus(2, false);
        });

        it("Should retrieve individual properties correctly", async function() {
            const property = await propertyListing.getProperty(1);
            expect(property.propertyId).to.equal(1);
            expect(property.physicalAddress).to.equal("Property 1");
            expect(property.owner).to.equal(realtor1.address);
        });

        it("Should reject retrieval of non-existent properties", async function() {
            await expect(
                propertyListing.getProperty(999)
            ).to.be.revertedWith("PropertyListing: Property does not exist");
        });

        it("Should return only properties for sale", async function() {
            const forSaleProperties = await propertyListing.getAllProperties();
            expect(forSaleProperties.length).to.equal(2); // Properties 1 and 3
            
            expect(forSaleProperties[0].propertyId).to.equal(1);
            expect(forSaleProperties[1].propertyId).to.equal(3);
        });

        it("Should return correct total properties count", async function() {
            expect(await propertyListing.getTotalPropertiesCount()).to.equal(3);
        });

        it("Should return empty array when no properties for sale", async function() {
            // Mark all remaining properties as sold
            await propertyListing.connect(realtor1).updatePropertyStatus(1, false);
            await propertyListing.connect(realtor1).updatePropertyStatus(3, false);
            
            const forSaleProperties = await propertyListing.getAllProperties();
            expect(forSaleProperties.length).to.equal(0);
        });
    });

    describe("Realtor Status Checks", function() {
        beforeEach(async function() {
            await propertyListing.registerRealtor(realtor1.address);
        });

        it("Should correctly identify registered realtors", async function() {
            expect(await propertyListing.checkRealtorStatus(realtor1.address)).to.be.true;
            expect(await propertyListing.checkRealtorStatus(realtor2.address)).to.be.false;
        });

        it("Should return false for zero address", async function() {
            expect(await propertyListing.checkRealtorStatus(ethers.constants.AddressZero)).to.be.false;
        });
    });

    describe("Edge Cases and Security", function() {
        beforeEach(async function() {
            await propertyListing.registerRealtor(realtor1.address);
        });

        it("Should handle multiple properties from same realtor", async function() {
            await propertyListing.connect(realtor1).listProperty("Property 1", "First", ethers.utils.parseEther("1"));
            await propertyListing.connect(realtor1).listProperty("Property 2", "Second", ethers.utils.parseEther("2"));
            
            const properties = await propertyListing.getAllProperties();
            expect(properties.length).to.equal(2);
            expect(properties[0].owner).to.equal(realtor1.address);
            expect(properties[1].owner).to.equal(realtor1.address);
        });

        it("Should handle very large property prices", async function() {
            const largePrice = ethers.utils.parseEther("1000000"); // 1M ETH
            await propertyListing.connect(realtor1).listProperty("Mansion", "Very expensive", largePrice);
            
            const property = await propertyListing.getProperty(1);
            expect(property.price).to.equal(largePrice);
        });

        it("Should handle very long descriptions", async function() {
            const longDescription = "A".repeat(1000); // 1000 character description
            await propertyListing.connect(realtor1).listProperty("Property", longDescription, ethers.utils.parseEther("1"));
            
            const property = await propertyListing.getProperty(1);
            expect(property.description).to.equal(longDescription);
        });

        it("Should maintain property ordering", async function() {
            await propertyListing.connect(realtor1).listProperty("First", "First property", ethers.utils.parseEther("1"));
            await propertyListing.connect(realtor1).listProperty("Second", "Second property", ethers.utils.parseEther("2"));
            await propertyListing.connect(realtor1).listProperty("Third", "Third property", ethers.utils.parseEther("3"));
            
            const properties = await propertyListing.getAllProperties();
            expect(properties[0].physicalAddress).to.equal("First");
            expect(properties[1].physicalAddress).to.equal("Second");
            expect(properties[2].physicalAddress).to.equal("Third");
        });
    });
});