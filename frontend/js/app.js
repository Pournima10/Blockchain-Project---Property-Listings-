/**
 * BlockEstate - Decentralized Real Estate Platform
 * Frontend JavaScript Application
 * 
 * This file handles all Web3 interactions, MetaMask connectivity,
 * and user interface logic for the property listing platform.
 * 
 * @author Senior Full-Stack Blockchain Architect
 */

// =============================================================
// LIBRARY CHECK AND INITIALIZATION
// =============================================================

// Check if ethers.js is loaded
if (typeof ethers === 'undefined') {
    console.error('Ethers.js library is not loaded!');
    alert('Error: Ethers.js library failed to load. Please refresh the page and check your internet connection.');
}

// =============================================================
// CONFIGURATION AND CONSTANTS
// =============================================================

// ⚠️ IMPORTANT: Update this address after deploying the contract
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Replace with your deployed contract address

// Contract ABI - Generated from PropertyListing.sol
const CONTRACT_ABI = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "propertyId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "bool",
          "name": "isForSale",
          "type": "bool"
        }
      ],
      "name": "PropertyStatusUpdated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "propertyId",
          "type": "uint256"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "owner",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        }
      ],
      "name": "PropertyListed",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "realtorAddress",
          "type": "address"
        }
      ],
      "name": "RealtorRegistered",
      "type": "event"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_address",
          "type": "address"
        }
      ],
      "name": "checkRealtorStatus",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getAllProperties",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "propertyId",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "owner",
              "type": "address"
            },
            {
              "internalType": "string",
              "name": "physicalAddress",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "description",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "price",
              "type": "uint256"
            },
            {
              "internalType": "bool",
              "name": "isForSale",
              "type": "bool"
            }
          ],
          "internalType": "struct PropertyListing.Property[]",
          "name": "",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_propertyId",
          "type": "uint256"
        }
      ],
      "name": "getProperty",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "propertyId",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "owner",
              "type": "address"
            },
            {
              "internalType": "string",
              "name": "physicalAddress",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "description",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "price",
              "type": "uint256"
            },
            {
              "internalType": "bool",
              "name": "isForSale",
              "type": "bool"
            }
          ],
          "internalType": "struct PropertyListing.Property",
          "name": "",
          "type": "tuple"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getTotalPropertiesCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "isRealtor",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_physicalAddress",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_description",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_price",
          "type": "uint256"
        }
      ],
      "name": "listProperty",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "platformOwner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "properties",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "propertyId",
          "type": "uint256"
        },
        {
          "internalType": "address",
          "name": "owner",
          "type": "address"
        },
        {
          "internalType": "string",
          "name": "physicalAddress",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "description",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "isForSale",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "propertyCounter",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_realtorAddress",
          "type": "address"
        }
      ],
      "name": "registerRealtor",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_propertyId",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "_isForSale",
          "type": "bool"
        }
      ],
      "name": "updatePropertyStatus",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
];

// Hardhat Local Network Configuration
const HARDHAT_NETWORK_CONFIG = {
    chainId: '0x7A69', // 31337 in hex
    chainName: 'Hardhat Local',
    rpcUrls: ['http://127.0.0.1:8545/'],
    nativeCurrency: {
        name: 'Ethereum',
        symbol: 'ETH',
        decimals: 18
    }
};

// =============================================================
// GLOBAL VARIABLES
// =============================================================

let provider = null;
let signer = null;
let contract = null;
let connectedAccount = null;
let isRealtor = false;
let isPlatformOwner = false;

// =============================================================
// DOM ELEMENTS
// =============================================================

const elements = {
    connectWallet: document.getElementById('connectWallet'),
    walletInfo: document.getElementById('walletInfo'),
    connectedAccount: document.getElementById('connectedAccount'),
    networkInfo: document.getElementById('networkInfo'),
    adminSection: document.getElementById('adminSection'),
    realtorSection: document.getElementById('realtorSection'),
    propertyManagementSection: document.getElementById('propertyManagementSection'),
    realtorRegistrationForm: document.getElementById('realtorRegistrationForm'),
    propertyListingForm: document.getElementById('propertyListingForm'),
    propertiesGrid: document.getElementById('propertiesGrid'),
    myPropertiesGrid: document.getElementById('myPropertiesGrid'),
    refreshListings: document.getElementById('refreshListings'),
    totalPropertiesCount: document.getElementById('totalPropertiesCount'),
    loadingState: document.getElementById('loadingState'),
    noPropertiesState: document.getElementById('noPropertiesState'),
    notificationContainer: document.getElementById('notificationContainer')
};

// =============================================================
// NOTIFICATION SYSTEM
// =============================================================

/**
 * Shows a notification to the user
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, info, warning)
 * @param {number} duration - How long to show the notification (ms)
 */
function showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    notification.innerHTML = `
        <span class="notification-icon">${icons[type] || '📢'}</span>
        <span class="notification-message">${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    elements.notificationContainer.appendChild(notification);
    
    // Auto-remove after duration
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, duration);
}

// =============================================================
// UTILITY FUNCTIONS
// =============================================================

/**
 * Formats an Ethereum address for display
 * @param {string} address - Full Ethereum address
 * @returns {string} Formatted address (0x1234...5678)
 */
function formatAddress(address) {
    if (!address) return 'Unknown';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

/**
 * Formats Wei to ETH with proper decimals
 * @param {string} weiValue - Value in Wei
 * @returns {string} Formatted ETH value
 */
function formatEther(weiValue) {
    try {
        return parseFloat(ethers.utils.formatEther(weiValue)).toFixed(4);
    } catch (error) {
        console.error('Error formatting ether:', error);
        return '0.0000';
    }
}

/**
 * Validates Ethereum address format
 * @param {string} address - Address to validate
 * @returns {boolean} True if valid address
 */
function isValidAddress(address) {
    return ethers.utils.isAddress(address);
}

/**
 * Enables or disables a button with loading state
 * @param {HTMLElement} button - Button element
 * @param {boolean} loading - Whether to show loading state
 * @param {string} originalText - Original button text
 */
function setButtonLoading(button, loading, originalText) {
    if (loading) {
        button.disabled = true;
        button.innerHTML = '<span class="btn-icon">⏳</span> Processing...';
    } else {
        button.disabled = false;
        button.innerHTML = originalText;
    }
}

// =============================================================
// METAMASK CONNECTION
// =============================================================

/**
 * Connects to MetaMask wallet
 */
async function connectWallet() {
    try {
        // Check if MetaMask is installed
        if (typeof window.ethereum === 'undefined') {
            showNotification('MetaMask is not installed. Please install MetaMask to use this application.', 'error');
            window.open('https://metamask.io/', '_blank');
            return;
        }

        setButtonLoading(elements.connectWallet, true, elements.connectWallet.innerHTML);

        // Request account access
        const accounts = await window.ethereum.request({ 
            method: 'eth_requestAccounts' 
        });

        if (accounts.length === 0) {
            throw new Error('No accounts found. Please unlock MetaMask.');
        }

        // Set up provider and signer
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        connectedAccount = accounts[0];

        // Check network
        const network = await provider.getNetwork();
        if (network.chainId !== 31337) {
            showNotification('Please switch to Hardhat Local Network (Chain ID: 31337)', 'warning');
            await switchToHardhatNetwork();
            return;
        }

        // Initialize contract
        console.log('🔗 Initializing contract...');
        console.log('Contract Address:', CONTRACT_ADDRESS);
        console.log('Signer:', await signer.getAddress());
        
        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
        console.log('✅ Contract initialized successfully');

        // Test contract immediately
        try {
            const owner = await contract.platformOwner();
            console.log('✅ Contract test successful - Platform Owner:', owner);
        } catch (contractTestError) {
            console.error('❌ Contract test failed:', contractTestError);
            throw new Error(`Contract not accessible: ${contractTestError.message}`);
        }

        // Update UI
        await updateWalletUI();
        await checkUserRole();
        await fetchProperties();

        showNotification('Successfully connected to MetaMask!', 'success');

    } catch (error) {
        console.error('Connection error:', error);
        
        if (error.code === 4001) {
            showNotification('Connection rejected by user.', 'warning');
        } else if (error.code === -32002) {
            showNotification('Connection request already pending. Please check MetaMask.', 'info');
        } else if (error.code === -32603 || error.message.includes('circuit breaker')) {
            showNotification('MetaMask circuit breaker triggered. Please: 1) Go to MetaMask Settings → Advanced → Reset Account, 2) Clear browser cache, 3) Refresh page', 'error');
            console.error('🔴 CIRCUIT BREAKER ERROR - Follow these steps:');
            console.error('1. Open MetaMask → Settings → Advanced → Reset Account');
            console.error('2. Clear browser cache (Cmd+Shift+Delete)');
            console.error('3. Refresh this page');
            console.error('4. Make sure Hardhat node is running on port 8545');
        } else if (error.message.includes('missing revert data') || error.message.includes('call exception')) {
            showNotification('Cannot connect to contract. Please check: 1) Hardhat node is running, 2) Contract is deployed, 3) You are on Hardhat network (Chain ID 31337)', 'error');
            console.error('🔴 CONTRACT CONNECTION ERROR');
            console.error('Check: Is Hardhat node running? Is contract deployed?');
        } else {
            showNotification(`Connection failed: ${error.message}`, 'error');
        }
    } finally {
        setButtonLoading(elements.connectWallet, false, 
            '<span class="btn-icon">🦊</span>Connect MetaMask');
    }
}

/**
 * Switches to Hardhat local network
 */
async function switchToHardhatNetwork() {
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: HARDHAT_NETWORK_CONFIG.chainId }]
        });
        
        // Retry connection after network switch
        setTimeout(connectWallet, 1000);
        
    } catch (error) {
        if (error.code === 4902) {
            // Network doesn't exist, add it
            try {
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [HARDHAT_NETWORK_CONFIG]
                });
                setTimeout(connectWallet, 1000);
            } catch (addError) {
                showNotification('Failed to add Hardhat network. Please add it manually.', 'error');
            }
        } else {
            showNotification('Failed to switch network. Please switch manually to Hardhat Local.', 'error');
        }
    }
}

/**
 * Updates the wallet UI with connection information
 */
async function updateWalletUI() {
    try {
        const network = await provider.getNetwork();
        
        elements.connectWallet.classList.add('hidden');
        elements.walletInfo.classList.remove('hidden');
        elements.connectedAccount.textContent = formatAddress(connectedAccount);
        elements.networkInfo.textContent = `${network.name} (${network.chainId})`;
        
    } catch (error) {
        console.error('Error updating wallet UI:', error);
    }
}

/**
 * Checks the user's role (platform owner, realtor, or regular user)
 */
async function checkUserRole() {
    try {
        if (!contract || !connectedAccount) return;

        // Check if platform owner
        const platformOwner = await contract.platformOwner();
        isPlatformOwner = platformOwner.toLowerCase() === connectedAccount.toLowerCase();

        // Check if realtor
        isRealtor = await contract.checkRealtorStatus(connectedAccount);

        // Update UI based on role
        updateRoleBasedUI();

    } catch (error) {
        console.error('Error checking user role:', error);
    }
}

/**
 * Updates UI based on user role
 */
function updateRoleBasedUI() {
    // Show admin section for platform owner
    if (isPlatformOwner) {
        elements.adminSection.classList.remove('hidden');
    } else {
        elements.adminSection.classList.add('hidden');
    }

    // Show realtor section for registered realtors
    if (isRealtor) {
        elements.realtorSection.classList.remove('hidden');
        elements.propertyManagementSection.classList.remove('hidden');
    } else {
        elements.realtorSection.classList.add('hidden');
        elements.propertyManagementSection.classList.add('hidden');
    }
}

// =============================================================
// ADMIN FUNCTIONS (Platform Owner)
// =============================================================

/**
 * Registers a new realtor
 */
async function registerRealtor() {
    try {
        const form = elements.realtorRegistrationForm;
        
        // Get the input value directly instead of using FormData
        const realtorAddressInput = document.getElementById('realtorAddress');
        const realtorAddress = realtorAddressInput ? realtorAddressInput.value.trim() : '';

        console.log('🔍 Registering realtor:', realtorAddress);

        // Validation
        if (!realtorAddress) {
            showNotification('Please enter a realtor address.', 'warning');
            return;
        }

        if (!isValidAddress(realtorAddress)) {
            showNotification('Please enter a valid Ethereum address.', 'error');
            return;
        }

        // Check if already a realtor
        const isAlreadyRealtor = await contract.checkRealtorStatus(realtorAddress);
        if (isAlreadyRealtor) {
            showNotification('This address is already a registered realtor.', 'info');
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        setButtonLoading(submitButton, true, originalText);

        // Register realtor
        const tx = await contract.registerRealtor(realtorAddress);
        
        showNotification('Transaction submitted. Waiting for confirmation...', 'info');
        await tx.wait();

        showNotification(`Successfully registered realtor: ${formatAddress(realtorAddress)}`, 'success');
        form.reset();

    } catch (error) {
        console.error('Error registering realtor:', error);
        
        if (error.code === 4001) {
            showNotification('Transaction rejected by user.', 'warning');
        } else if (error.message.includes('Only platform owner')) {
            showNotification('Only the platform owner can register realtors.', 'error');
        } else {
            showNotification(`Registration failed: ${error.message}`, 'error');
        }
    } finally {
        const submitButton = elements.realtorRegistrationForm.querySelector('button[type="submit"]');
        const originalText = '<span class="btn-icon">👤</span>Register Realtor';
        setButtonLoading(submitButton, false, originalText);
    }
}

// =============================================================
// REALTOR FUNCTIONS
// =============================================================

/**
 * Lists a new property
 */
async function listProperty() {
    try {
        const form = elements.propertyListingForm;
        
        // Get input values directly
        const propertyAddressInput = document.getElementById('propertyAddress');
        const propertyDescriptionInput = document.getElementById('propertyDescription');
        const propertyPriceInput = document.getElementById('propertyPrice');
        
        const propertyAddress = propertyAddressInput ? propertyAddressInput.value.trim() : '';
        const propertyDescription = propertyDescriptionInput ? propertyDescriptionInput.value.trim() : '';
        const propertyPrice = propertyPriceInput ? propertyPriceInput.value : '';

        console.log('🔍 Listing property:', { propertyAddress, propertyDescription, propertyPrice });

        // Validation
        if (!propertyAddress || !propertyDescription || !propertyPrice) {
            showNotification('Please fill in all fields.', 'warning');
            return;
        }

        if (parseFloat(propertyPrice) <= 0) {
            showNotification('Price must be greater than 0.', 'error');
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        setButtonLoading(submitButton, true, originalText);

        // Convert price to Wei
        const priceInWei = ethers.utils.parseEther(propertyPrice);

        // List property
        const tx = await contract.listProperty(
            propertyAddress,
            propertyDescription,
            priceInWei
        );

        showNotification('Transaction submitted. Waiting for confirmation...', 'info');
        await tx.wait();

        showNotification('Property listed successfully!', 'success');
        form.reset();

        // Refresh property listings
        await fetchProperties();

    } catch (error) {
        console.error('Error listing property:', error);
        
        if (error.code === 4001) {
            showNotification('Transaction rejected by user.', 'warning');
        } else if (error.message.includes('Only registered realtors')) {
            showNotification('Only registered realtors can list properties.', 'error');
        } else {
            showNotification(`Listing failed: ${error.message}`, 'error');
        }
    } finally {
        const submitButton = elements.propertyListingForm.querySelector('button[type="submit"]');
        const originalText = '<span class="btn-icon">📝</span>List Property';
        setButtonLoading(submitButton, false, originalText);
    }
}

/**
 * Updates a property's sale status
 * @param {number} propertyId - ID of the property to update
 * @param {boolean} isForSale - New sale status
 */
async function updatePropertyStatus(propertyId, isForSale) {
    try {
        const tx = await contract.updatePropertyStatus(propertyId, isForSale);
        
        showNotification('Transaction submitted. Waiting for confirmation...', 'info');
        await tx.wait();

        const status = isForSale ? 'relisted for sale' : 'marked as sold';
        showNotification(`Property ${status} successfully!`, 'success');

        // Refresh property listings
        await fetchProperties();

    } catch (error) {
        console.error('Error updating property status:', error);
        
        if (error.code === 4001) {
            showNotification('Transaction rejected by user.', 'warning');
        } else if (error.message.includes('Only property owner')) {
            showNotification('Only the property owner can update the status.', 'error');
        } else {
            showNotification(`Status update failed: ${error.message}`, 'error');
        }
    }
}

// =============================================================
// PROPERTY DISPLAY FUNCTIONS
// =============================================================

/**
 * Fetches and displays all properties
 */
async function fetchProperties() {
    try {
        console.log('🔍 Starting fetchProperties...');
        console.log('Contract object:', contract);
        console.log('Connected account:', connectedAccount);
        
        if (!contract) {
            console.error('❌ Contract not initialized');
            showNotification('Contract not initialized. Please connect MetaMask first.', 'warning');
            return;
        }

        if (!provider) {
            console.error('❌ Provider not initialized');
            showNotification('Web3 provider not found. Please connect MetaMask.', 'error');
            return;
        }

        showLoadingState();
        console.log('📡 Fetching properties from blockchain...');

        // Test basic contract connectivity first
        try {
            const network = await provider.getNetwork();
            console.log('🌐 Connected to network:', network.name, 'Chain ID:', network.chainId);
            
            if (network.chainId !== 31337) {
                throw new Error(`Wrong network. Expected Chain ID 31337, got ${network.chainId}`);
            }
        } catch (networkError) {
            console.error('❌ Network error:', networkError);
            hideLoadingState();
            showNotification('Please switch to Hardhat Local Network (Chain ID: 31337)', 'error');
            return;
        }

        // Test contract interaction
        try {
            console.log('🔍 Testing contract connectivity...');
            const totalCount = await contract.getTotalPropertiesCount();
            console.log('✅ Total properties count:', totalCount.toString());
            elements.totalPropertiesCount.textContent = totalCount.toString();
        } catch (contractError) {
            console.error('❌ Contract interaction error:', contractError);
            hideLoadingState();
            showNotification(`Contract error: ${contractError.message}`, 'error');
            return;
        }

        // Fetch all properties for sale
        try {
            console.log('📋 Fetching all properties...');
            const properties = await contract.getAllProperties();
            console.log('✅ Properties fetched:', properties.length, 'properties');
            
            hideLoadingState();

            if (properties.length === 0) {
                console.log('ℹ️ No properties found');
                showNoPropertiesState();
            } else {
                console.log('🏠 Displaying properties:', properties);
                displayProperties(properties);
            }

            // If user is a realtor, show their properties in management section
            if (isRealtor) {
                console.log('👤 User is realtor, loading personal properties...');
                await displayMyProperties();
            }

        } catch (fetchError) {
            console.error('❌ Error fetching properties:', fetchError);
            hideLoadingState();
            showNotification(`Failed to fetch properties: ${fetchError.message}`, 'error');
        }

    } catch (error) {
        console.error('❌ Unexpected error in fetchProperties:', error);
        hideLoadingState();
        showNotification('An unexpected error occurred. Check console for details.', 'error');
    }
}

/**
 * Displays properties in the grid
 * @param {Array} properties - Array of property objects
 */
function displayProperties(properties) {
    elements.propertiesGrid.innerHTML = '';
    elements.noPropertiesState.classList.add('hidden');

    properties.forEach(property => {
        const propertyCard = createPropertyCard(property, false);
        elements.propertiesGrid.appendChild(propertyCard);
    });
}

/**
 * Displays the current user's properties
 */
async function displayMyProperties() {
    try {
        if (!connectedAccount || !contract) return;

        // Fetch total properties and filter by owner
        const totalCount = await contract.getTotalPropertiesCount();
        const myProperties = [];

        for (let i = 1; i <= totalCount; i++) {
            try {
                const property = await contract.getProperty(i);
                if (property.owner.toLowerCase() === connectedAccount.toLowerCase()) {
                    myProperties.push(property);
                }
            } catch (error) {
                // Property might not exist, continue
                continue;
            }
        }

        elements.myPropertiesGrid.innerHTML = '';

        if (myProperties.length === 0) {
            elements.myPropertiesGrid.innerHTML = `
                <div class="no-properties-state">
                    <div class="empty-state-icon">🏠</div>
                    <h3>No Properties Listed</h3>
                    <p>You haven't listed any properties yet.</p>
                </div>
            `;
        } else {
            myProperties.forEach(property => {
                const propertyCard = createPropertyCard(property, true);
                elements.myPropertiesGrid.appendChild(propertyCard);
            });
        }

    } catch (error) {
        console.error('Error fetching my properties:', error);
    }
}

/**
 * Creates a property card element
 * @param {Object} property - Property object from contract
 * @param {boolean} isOwner - Whether the current user owns this property
 * @returns {HTMLElement} Property card element
 */
function createPropertyCard(property, isOwner = false) {
    const card = document.createElement('div');
    card.className = 'property-card';
    
    const statusClass = property.isForSale ? 'status-for-sale' : 'status-sold';
    const statusText = property.isForSale ? 'For Sale' : 'Sold';
    
    card.innerHTML = `
        <div class="property-header">
            <div class="property-id">Property #${property.propertyId}</div>
            <div class="property-address">${property.physicalAddress}</div>
            <div class="property-price">${formatEther(property.price)} ETH</div>
        </div>
        
        <div class="property-description">
            ${property.description}
        </div>
        
        <div class="property-meta">
            <div class="property-owner">
                <strong>Listed by:</strong> ${formatAddress(property.owner)}
            </div>
            <div class="property-status">
                <span class="status-badge ${statusClass}">${statusText}</span>
            </div>
        </div>
        
        ${isOwner ? createPropertyActions(property) : ''}
    `;
    
    return card;
}

/**
 * Creates action buttons for property owner
 * @param {Object} property - Property object
 * @returns {string} HTML string for actions
 */
function createPropertyActions(property) {
    if (property.isForSale) {
        return `
            <div class="property-actions">
                <button class="btn btn-danger" onclick="updatePropertyStatus(${property.propertyId}, false)">
                    <span class="btn-icon">🚫</span>
                    Mark as Sold
                </button>
            </div>
        `;
    } else {
        return `
            <div class="property-actions">
                <button class="btn btn-success" onclick="updatePropertyStatus(${property.propertyId}, true)">
                    <span class="btn-icon">🔄</span>
                    Relist for Sale
                </button>
            </div>
        `;
    }
}

/**
 * Shows loading state
 */
function showLoadingState() {
    elements.loadingState.classList.remove('hidden');
    elements.propertiesGrid.classList.add('hidden');
    elements.noPropertiesState.classList.add('hidden');
}

/**
 * Hides loading state
 */
function hideLoadingState() {
    elements.loadingState.classList.add('hidden');
    elements.propertiesGrid.classList.remove('hidden');
}

/**
 * Shows no properties state
 */
function showNoPropertiesState() {
    elements.noPropertiesState.classList.remove('hidden');
    elements.propertiesGrid.innerHTML = '';
}

// =============================================================
// EVENT LISTENERS
// =============================================================

/**
 * Initialize event listeners when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Application initialized');
    console.log('📋 Elements check:', {
        connectWallet: !!elements.connectWallet,
        realtorRegistrationForm: !!elements.realtorRegistrationForm,
        propertyListingForm: !!elements.propertyListingForm,
        refreshListings: !!elements.refreshListings
    });

    // Wallet connection
    if (elements.connectWallet) {
        elements.connectWallet.addEventListener('click', connectWallet);
    }

    // Form submissions
    if (elements.realtorRegistrationForm) {
        elements.realtorRegistrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('📝 Realtor registration form submitted');
            registerRealtor();
        });
    }

    if (elements.propertyListingForm) {
        elements.propertyListingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('📝 Property listing form submitted');
            listProperty();
        });
    }

    // Refresh button
    if (elements.refreshListings) {
        elements.refreshListings.addEventListener('click', fetchProperties);
    }

    // MetaMask account/network change listeners
    if (window.ethereum) {
        window.ethereum.on('accountsChanged', function(accounts) {
            if (accounts.length === 0) {
                // User disconnected
                location.reload();
            } else if (accounts[0] !== connectedAccount) {
                // User switched accounts
                location.reload();
            }
        });

        window.ethereum.on('chainChanged', function(chainId) {
            // User switched networks
            location.reload();
        });
    }

    // Auto-connect if previously connected
    if (window.ethereum && window.ethereum.selectedAddress) {
        connectWallet();
    }

    console.log('🚀 BlockEstate application initialized');
    console.log('📋 Contract Address:', CONTRACT_ADDRESS);
    console.log('🌐 Please make sure you are connected to Hardhat Local Network (Chain ID: 31337)');
});

// =============================================================
// GLOBAL ERROR HANDLING
// =============================================================

window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showNotification('An unexpected error occurred. Please check the console.', 'error');
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    showNotification('An unexpected error occurred. Please try again.', 'error');
});

// =============================================================
// EXPOSE FUNCTIONS TO GLOBAL SCOPE (for HTML onclick handlers)
// =============================================================

window.updatePropertyStatus = updatePropertyStatus;