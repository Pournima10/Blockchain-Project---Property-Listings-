# 🚀 Quick Start & Troubleshooting Guide

## ✅ Step-by-Step Setup (Do in Order!)

### 1. Start Hardhat Node (Terminal 1)
```bash
npx hardhat node
```
**Leave this running!** Save the account addresses and private keys shown.

### 2. Deploy Contract (Terminal 2)
```bash
npx hardhat run scripts/deploy.js --network localhost
```
**Copy the contract address** from the output.

### 3. Add Test Data (Terminal 2)
```bash
npx hardhat run scripts/add-test-properties.js --network localhost
```
This adds 3 test properties so you have something to see!

### 4. Start Frontend Server (Terminal 3)
```bash
cd frontend
python -m http.server 8080
```

### 5. Setup MetaMask

**Add Hardhat Network:**
- Network Name: `Hardhat Local`
- RPC URL: `http://127.0.0.1:8545`
- Chain ID: `31337`
- Currency Symbol: `ETH`

**Import Accounts (from Terminal 1 output):**
- Account #0: Platform Owner (can register realtors)
- Account #1: Realtor (can list properties)
- Account #2: Regular user

### 6. Access Application
Open browser: `http://localhost:8080` or `http://127.0.0.1:8080`

---

## 🔧 Common Errors & Fixes

### ❌ "Cannot read properties of null (reading 'trim')"
**Fixed!** The form inputs are now accessed directly by ID.

### ❌ "Circuit breaker is open"
**Fix:**
1. Open MetaMask → Settings → Advanced
2. Click "Reset Account"
3. Clear browser cache (Cmd+Shift+Delete)
4. Refresh page

### ❌ "Failed to load properties"
**Cause:** No properties listed yet
**Fix:** Run `npx hardhat run scripts/add-test-properties.js --network localhost`

### ❌ "Wrong network" or "Chain ID mismatch"
**Fix:** Switch MetaMask to "Hardhat Local" network (Chain ID: 31337)

### ❌ "Contract not found"
**Fix:** 
1. Make sure Hardhat node is running
2. Redeploy: `npx hardhat run scripts/deploy.js --network localhost`
3. Update contract address in `frontend/js/app.js` if it changed

### ❌ "Transaction failed"
**Possible causes:**
- Wrong account role (only Platform Owner can register realtors, only Realtors can list properties)
- Insufficient gas (shouldn't happen on local network)
- Contract not deployed

---

## 🧪 Testing Your Setup

### Quick Diagnostic
Open: `http://localhost:8080/diagnostics.html`

This will check:
- ✅ Ethers.js loading
- ✅ MetaMask installation
- ✅ Hardhat connectivity
- ✅ Contract deployment
- ✅ Network configuration

### Check Contract Status
```bash
npx hardhat run scripts/check-properties.js --network localhost
```
Shows how many properties are stored.

---

## 📝 Usage Flow

### As Platform Owner (Account #0):
1. Connect MetaMask
2. You'll see "Platform Administration" section
3. Enter a realtor address (use Account #1's address)
4. Click "Register Realtor"

### As Realtor (Account #1):
1. Switch MetaMask to Account #1
2. Refresh page
3. You'll see "List New Property" section
4. Fill in property details
5. Click "List Property"

### As User (Any Account):
1. Connect MetaMask
2. Browse properties in "Public Property Listings"
3. See all available properties

---

## 🆘 Still Having Issues?

1. **Check browser console** (F12) for error messages
2. **Check Hardhat terminal** for any errors
3. **Try the diagnostic page**: `http://localhost:8080/diagnostics.html`
4. **Restart everything:**
   ```bash
   # Stop Hardhat node (Ctrl+C)
   # Stop Python server (Ctrl+C)
   # Close browser
   # Start over from Step 1
   ```

---

## 💡 Pro Tips

- **Use 127.0.0.1 instead of localhost** in URLs if having connection issues
- **Keep all 3 terminals open** while using the app
- **Don't close Hardhat node** or you'll lose all data
- **Reset MetaMask account** if you restart Hardhat node
- **Check "Network Status" in MetaMask** to see if you're connected

---

## 📞 Account Addresses (from Hardhat)

After running `npx hardhat node`, you'll see these addresses:

- **Account #0**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266` (Platform Owner)
- **Account #1**: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8` (Realtor 1)
- **Account #2**: `0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC` (Realtor 2)

Import their private keys into MetaMask!

---

**Contract Address**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

This is the default first deployment address on Hardhat local network.