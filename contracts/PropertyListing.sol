// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title PropertyListing
 * @dev A smart contract for decentralized real estate property listings
 * @notice This contract serves as a transparent, blockchain-based property ledger
 * @author Senior Full-Stack Blockchain Architect
 */
contract PropertyListing {
    
    // =============================================================
    //                          STATE VARIABLES
    // =============================================================
    
    /// @notice The platform owner (contract deployer) who can register realtors
    address public platformOwner;
    
    /// @notice Counter for generating unique property IDs
    uint public propertyCounter;
    
    /// @notice Mapping to track registered realtor addresses
    mapping(address => bool) public isRealtor;
    
    /// @notice Mapping from property ID to Property struct
    mapping(uint => Property) public properties;
    
    // =============================================================
    //                          STRUCTS
    // =============================================================
    
    /**
     * @dev Struct to represent a property listing
     * @param propertyId Unique identifier for the property
     * @param owner Address of the realtor who listed the property
     * @param physicalAddress Physical location of the property
     * @param description Detailed description of the property
     * @param price Price in Wei (smallest unit of Ether)
     * @param isForSale Whether the property is currently available for sale
     */
    struct Property {
        uint propertyId;
        address owner;
        string physicalAddress;
        string description;
        uint256 price;
        bool isForSale;
    }
    
    // =============================================================
    //                          EVENTS
    // =============================================================
    
    /// @notice Emitted when a new realtor is registered
    event RealtorRegistered(address indexed realtorAddress);
    
    /// @notice Emitted when a new property is listed
    event PropertyListed(
        uint indexed propertyId, 
        address indexed owner, 
        uint256 price
    );
    
    /// @notice Emitted when a property's sale status is updated
    event PropertyStatusUpdated(uint indexed propertyId, bool isForSale);
    
    // =============================================================
    //                          MODIFIERS
    // =============================================================
    
    /**
     * @dev Restricts function access to platform owner only
     */
    modifier onlyPlatformOwner() {
        require(
            msg.sender == platformOwner, 
            "PropertyListing: Only platform owner can perform this action"
        );
        _;
    }
    
    /**
     * @dev Restricts function access to registered realtors only
     */
    modifier onlyRealtor() {
        require(
            isRealtor[msg.sender], 
            "PropertyListing: Only registered realtors can perform this action"
        );
        _;
    }
    
    /**
     * @dev Restricts function access to the property owner only
     * @param _propertyId The ID of the property to check ownership
     */
    modifier onlyPropertyOwner(uint _propertyId) {
        require(
            properties[_propertyId].owner == msg.sender,
            "PropertyListing: Only property owner can perform this action"
        );
        _;
    }
    
    /**
     * @dev Validates that a property exists
     * @param _propertyId The ID of the property to validate
     */
    modifier propertyExists(uint _propertyId) {
        require(
            _propertyId > 0 && _propertyId <= propertyCounter,
            "PropertyListing: Property does not exist"
        );
        _;
    }
    
    // =============================================================
    //                          CONSTRUCTOR
    // =============================================================
    
    /**
     * @dev Sets the contract deployer as the platform owner
     */
    constructor() {
        platformOwner = msg.sender;
        propertyCounter = 0;
    }
    
    // =============================================================
    //                          ADMIN FUNCTIONS
    // =============================================================
    
    /**
     * @notice Registers a new realtor address (Platform Owner only)
     * @dev Only the platform owner can register new realtors
     * @param _realtorAddress The address to register as a realtor
     */
    function registerRealtor(address _realtorAddress) 
        external 
        onlyPlatformOwner 
    {
        require(
            _realtorAddress != address(0), 
            "PropertyListing: Invalid realtor address"
        );
        require(
            !isRealtor[_realtorAddress], 
            "PropertyListing: Address is already a registered realtor"
        );
        
        isRealtor[_realtorAddress] = true;
        emit RealtorRegistered(_realtorAddress);
    }
    
    // =============================================================
    //                          REALTOR FUNCTIONS
    // =============================================================
    
    /**
     * @notice Lists a new property for sale (Realtor only)
     * @dev Creates a new property listing with automatic ID assignment
     * @param _physicalAddress The physical address of the property
     * @param _description Detailed description of the property
     * @param _price The listing price in Wei
     */
    function listProperty(
        string memory _physicalAddress,
        string memory _description,
        uint256 _price
    ) external onlyRealtor {
        require(bytes(_physicalAddress).length > 0, "PropertyListing: Physical address cannot be empty");
        require(bytes(_description).length > 0, "PropertyListing: Description cannot be empty");
        require(_price > 0, "PropertyListing: Price must be greater than 0");
        
        propertyCounter++;
        
        properties[propertyCounter] = Property({
            propertyId: propertyCounter,
            owner: msg.sender,
            physicalAddress: _physicalAddress,
            description: _description,
            price: _price,
            isForSale: true
        });
        
        emit PropertyListed(propertyCounter, msg.sender, _price);
    }
    
    /**
     * @notice Updates the sale status of a property (Property Owner only)
     * @dev Allows property owner to mark property as sold or relist it
     * @param _propertyId The ID of the property to update
     * @param _isForSale New sale status (true = for sale, false = sold/unlisted)
     */
    function updatePropertyStatus(uint _propertyId, bool _isForSale)
        external
        propertyExists(_propertyId)
        onlyPropertyOwner(_propertyId)
    {
        properties[_propertyId].isForSale = _isForSale;
        emit PropertyStatusUpdated(_propertyId, _isForSale);
    }
    
    // =============================================================
    //                          VIEW FUNCTIONS
    // =============================================================
    
    /**
     * @notice Retrieves detailed information about a specific property
     * @dev Public function to view any property's details
     * @param _propertyId The ID of the property to retrieve
     * @return Property struct containing all property details
     */
    function getProperty(uint _propertyId) 
        public 
        view 
        propertyExists(_propertyId)
        returns (Property memory) 
    {
        return properties[_propertyId];
    }
    
    /**
     * @notice Retrieves all properties currently listed for sale
     * @dev Returns an array of Property structs for properties marked as for sale
     * @return Array of Property structs that are currently for sale
     */
    function getAllProperties() public view returns (Property[] memory) {
        // First, count how many properties are for sale
        uint forSaleCount = 0;
        for (uint i = 1; i <= propertyCounter; i++) {
            if (properties[i].isForSale) {
                forSaleCount++;
            }
        }
        
        // Create array with exact size needed
        Property[] memory forSaleProperties = new Property[](forSaleCount);
        uint currentIndex = 0;
        
        // Populate array with properties for sale
        for (uint i = 1; i <= propertyCounter; i++) {
            if (properties[i].isForSale) {
                forSaleProperties[currentIndex] = properties[i];
                currentIndex++;
            }
        }
        
        return forSaleProperties;
    }
    
    /**
     * @notice Gets the total number of properties ever listed
     * @dev Returns the current property counter value
     * @return Total number of properties listed on the platform
     */
    function getTotalPropertiesCount() public view returns (uint) {
        return propertyCounter;
    }
    
    /**
     * @notice Checks if an address is a registered realtor
     * @dev Public function to verify realtor status
     * @param _address The address to check
     * @return Boolean indicating if the address is a registered realtor
     */
    function checkRealtorStatus(address _address) public view returns (bool) {
        return isRealtor[_address];
    }
}