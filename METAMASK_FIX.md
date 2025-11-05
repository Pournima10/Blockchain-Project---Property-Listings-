# 🚨 MetaMask Circuit Breaker Fix Guide

## The Problem
MetaMask's circuit breaker has been triggered due to failed connection attempts. This blocks all further requests.

## Quick Fix Steps

### 1. Reset MetaMask Account
- Open MetaMask
- Click the **3 dots menu** (top right)
- Go to **Settings** → **Advanced**
- Scroll down and click **"Clear activity tab data"**
- Then click **"Reset Account"** (this only clears local cache, doesn't delete your wallet)

### 2. Clear Browser Cache
- Press `Cmd + Shift + Delete` (Mac) or `Ctrl + Shift + Delete` (Windows)
- Select "Cached images and files"
- Click "Clear data"

### 3. Restart Browser
- Close and reopen your browser completely
- This clears any stuck connections

### 4. Verify Hardhat Network Settings
Make sure your Hardhat network in MetaMask has these EXACT settings:
- **Network Name**: Hardhat Local
- **RPC URL**: `http://127.0.0.1:8545` (NOT localhost)
- **Chain ID**: `31337`
- **Currency Symbol**: `ETH`

### 5. Check Hardhat Node is Running
In terminal, make sure `npx hardhat node` is still running without errors.

## After Reset - Reconnect Steps

1. Open `http://localhost:8080` (or use `http://127.0.0.1:8080`)
2. Click "Connect MetaMask"
3. Select the Platform Owner account
4. You should see properties load!

## Still Having Issues?

Check browser console (F12) for specific error messages and share them.