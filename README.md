# 🏠 BlockEstate - Decentralized Real Estate Platform

**A Proof-of-Concept blockchain-based property listing platform built on Ethereum**

[![Solidity](https://img.shields.io/badge/Solidity-^0.8.19-363636?style=flat-square&logo=solidity)](https://soliditylang.org/)
[![Hardhat](https://img.shields.io/badge/Hardhat-2.19.0-yellow?style=flat-square)](https://hardhat.org/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Local%20Network-blue?style=flat-square&logo=ethereum)](https://ethereum.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

## 🎯 Project Overview

BlockEstate is a decentralized real estate listing platform that demonstrates the viability of blockchain-based property ledgers. Unlike traditional centralized MLS systems, this platform provides:

- **Transparent Property Listings**: All data stored on a public blockchain
- **Data Integrity**: Immutable records prevent tampering or data corruption  
- **Decentralized Access**: No single point of failure or control
- **Role-Based Permissions**: Secure access control for platform management

## 🏗️ Architecture

### Smart Contract (`PropertyListing.sol`)
- **Platform Owner**: Can register new realtors
- **Registered Realtors**: Can list and manage properties
- **Public Access**: Anyone can view property listings
- **Data Storage**: All property data stored on-chain for transparency

### Frontend (Vanilla HTML/CSS/JavaScript)
- **MetaMask Integration**: Seamless wallet connectivity
- **Role-Based UI**: Dynamic interface based on user permissions
- **Real-Time Updates**: Live blockchain data synchronization
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MetaMask browser extension

### 1. Installation

```bash
# Clone and navigate to the project
cd /path/to/your/project

# Install dependencies
npm install

# Alternative: Use yarn
yarn install
```

### 2. Start Hardhat Local Network

```bash
# Start the local blockchain (keep this terminal open)
npx hardhat node
```

**Important**: Save the account addresses and private keys shown in the terminal output. You'll need them for MetaMask setup.

### 3. Deploy Smart Contract

Open a new terminal and run:

```bash
# Deploy contract to local network
npx hardhat run scripts/deploy.js --network localhost
```

**Copy the deployed contract address** from the output and update it in `frontend/js/app.js`:

```javascript
// Update this line with your deployed contract address
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
```

### 4. Configure MetaMask

#### Add Hardhat Network to MetaMask:
- Open MetaMask → Settings → Networks → Add Network
- **Network Name**: Hardhat Local
- **RPC URL**: `http://127.0.0.1:8545/`
- **Chain ID**: `31337`
- **Currency Symbol**: `ETH`

#### Import Test Accounts (private keys) into MetaMask — exactly where to paste them:
1. Run `npx hardhat node` and copy a private key shown in the terminal (it will look like `0x...`).
2. Open the MetaMask extension in your browser.
3. Make sure the network is set to the Hardhat Local network you added.
4. Click your account circle/icon (top-right), then choose "Import account".
5. In the "Import Account" dialog:
   - Select "Private Key" as the import method.
   - Paste the private key (including the leading `0x`) into the input field.
   - Click "Import".
6. The imported account will appear in MetaMask and its public address should match the corresponding address printed by Hardhat.
7. Repeat for other private keys (Account #1, #2, etc.).

Notes:
- Do NOT import any real/mainnet private keys into a local/test environment.
- If you prefer JSON keystore import, use "Import account" → "JSON file" and follow MetaMask prompts.
- On MetaMask Mobile: Menu → Settings → Import account → choose method (Private Key / JSON).