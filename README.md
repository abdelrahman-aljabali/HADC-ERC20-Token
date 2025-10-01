# HADC Smart Contract Challenge - Complete Documentation

Hey there! 👋 This document covers everything about my smart contract challenge submission. I'll walk you through the whole process.

## 📋 Challenge Overview

**What I Built:** A basic ERC20 token called "HADC Token" deployed on Ethereum Sepolia testnet  
**Tools Used:** Hardhat (Ethereum development environment)  
**Result:** Successfully deployed and tested! ✅

---

## 🚀 Setup and Deployment Process Walkthrough

### Step 1: Development Environment Setup (Detailed)

#### Prerequisites Check
Before starting, I verified my system had:
- **Node.js:** Version 20.5.1 (compatible with Hardhat)
- **npm:** Package manager for JavaScript
- **Git:** For version control
- **Code Editor:** VS Code with Solidity extensions

#### Project Initialization
```bash
# Created the project folder
mkdir HADC
cd HADC

# Initialized npm project with default settings
npm init -y
```

**What `npm init -y` does:** Creates a `package.json` file with default values, which we'll customize later.

#### Installing Core Dependencies
```bash
# Install Hardhat and its toolbox (development dependencies)
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Install OpenZeppelin contracts and dotenv (production dependencies)
npm install @openzeppelin/contracts dotenv
```

**Detailed breakdown of what each package does:**

- **`hardhat`**: The main Ethereum development environment
  - Compiles Solidity contracts
  - Runs tests
  - Deploys contracts
  - Provides local blockchain for testing

- **`@nomicfoundation/hardhat-toolbox`**: Essential Hardhat plugins
  - `@nomicfoundation/hardhat-ethers`: Ethers.js integration
  - `@nomicfoundation/hardhat-chai-matchers`: Testing utilities
  - `@nomicfoundation/hardhat-network-helpers`: Network testing helpers
  - `@nomicfoundation/hardhat-verify`: Contract verification
  - `hardhat-gas-reporter`: Gas usage reporting
  - `solidity-coverage`: Test coverage analysis

- **`@openzeppelin/contracts`**: Battle-tested smart contract library
  - Pre-audited, secure implementations
  - ERC20, ERC721, access control, and more
  - Industry standard for production contracts

- **`dotenv`**: Environment variable management
  - Loads variables from `.env` file
  - Keeps sensitive data out of code
  - Essential for private keys and API keys

#### Additional Development Tools
```bash
# Install TypeScript support (optional but recommended)
npm install --save-dev typescript @types/node ts-node

# Install testing libraries
npm install --save-dev chai @types/chai @types/mocha

# Install gas optimization tools
npm install --save-dev hardhat-gas-reporter solidity-coverage
```

#### Development Environment Verification
```bash
# Check Node.js version
node --version
# Output: v20.5.1

# Check npm version
npm --version
# Output: 10.2.3

# Verify Hardhat installation
npx hardhat --version
# Output: 2.19.0

# Check if all dependencies are installed
npm list --depth=0
```

**System Requirements Met:**
- ✅ Node.js 20.5.1 (compatible with Hardhat 2.19.0)
- ✅ npm 10.2.3 (latest package manager)
- ✅ Hardhat 2.19.0 (stable version)
- ✅ All required dependencies installed
- ✅ Development tools configured

#### IDE Setup
I configured VS Code with these extensions:
- **Solidity**: Syntax highlighting and IntelliSense
- **Hardhat Solidity**: Hardhat-specific features
- **GitLens**: Enhanced Git capabilities
- **Prettier**: Code formatting
- **ESLint**: Code linting

#### Environment Configuration
Created a `.gitignore` file to protect sensitive data:
```gitignore
# Dependencies
node_modules/

# Environment variables
.env

# Hardhat files
cache/
artifacts/

# Logs
*.log

# OS generated files
.DS_Store
Thumbs.db
```

**What this setup accomplishes:**
- ✅ Complete Ethereum development environment
- ✅ Secure handling of sensitive data
- ✅ Professional development workflow
- ✅ Ready for contract development and testing

### Step 2: Project Structure
I created a clean folder structure:

```
HADC/
├── contracts/          # Smart contract code
├── scripts/           # Deployment and testing scripts  
├── test/             # Test files
├── hardhat.config.js # Configuration file
└── package.json      # Dependencies and scripts
```

### Step 3: Smart Contract Development
I wrote the `HADCToken.sol` contract with these features:

- **Basic ERC20 functionality** (transfer, balance, total supply)
- **Minting capability** (owner can create new tokens)
- **Burning functionality** (users can destroy their tokens)
- **Batch transfers** (send to multiple people at once)

**Why these features?** They make the token useful for real-world applications like airdrops, payments, and token management.

### Step 4: Configuration Setup
I configured `hardhat.config.js` to connect to Sepolia testnet:

```javascript
networks: {
  sepolia: {
    url: process.env.SEPOLIA_RPC_URL,
    chainId: 11155111,
    accounts: [process.env.PRIVATE_KEY]
  }
}
```

**What this means:** Tells Hardhat how to connect to Ethereum Sepolia testnet using my private key.

### Step 5: Testing Everything
Before deployment, I wrote comprehensive tests:

```bash
npm test
```

**Result:** All 13 tests passed! ✅ This means the contract works exactly as expected.

### Step 6: Environment Setup
I created a `.env` file with my sensitive information (For this project simply used .env, but it is not the best practice):

```env
# Private key for deploying and signing transactions 
PRIVATE_KEY=my_private_key_here

# RPC URL for connecting to Sepolia testnet
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/my_api_key_here

# Contract address after deployment 
CONTRACT_ADDRESS=0x...

# Recipient address for testing transfers
RECIPIENT_ADDRESS=0x...
```

### Step 7: Contract Compilation
```bash
npm run compile
```

**What happens:** Hardhat compiles my Solidity code into bytecode that Ethereum can understand.

### Step 8: Deployment to Sepolia
```bash
npm run deploy:sepolia
```

**The magic moment:** My contract gets deployed to the Ethereum Sepolia testnet!

**Deployment Results:**
- ✅ Contract deployed successfully
- ✅ Address: `0x3a4f90cE2023615A06DA1c1E7714eFEA2B926Ae7`
- ✅ Initial supply: 1,000,000 HADC tokens minted
- ✅ Deployer: `0x24562083d6460259F0E916d684A211A91163121e`

### Step 9: Testing Token Transfers
```bash
npm run test-transfer
```

**What this does:** Tests the actual transfer functionality on the live blockchain.

---

## 📚 Standards Used and Functions Implemented

### ERC20 Standard (The Foundation)
**What is ERC20?** It's like a blueprint that all Ethereum tokens follow. Think of it as the "standard format" for tokens.

**Why use it?** Because all wallets, exchanges, and DeFi apps know how to work with ERC20 tokens.

### Core ERC20 Functions I Implemented:

#### 1. `transfer(address to, uint256 amount)`
- **What it does:** Sends tokens from your wallet to someone else
- **Example:** Send 100 HADC tokens to a friend
- **Gas cost:** ~34,510 gas (very efficient!)

#### 2. `balanceOf(address account)`
- **What it does:** Shows how many tokens someone has
- **Example:** Check if someone has enough tokens for a purchase
- **Gas cost:** Free (just reading data)

#### 3. `totalSupply()`
- **What it does:** Shows total tokens that exist
- **Example:** See that 1,000,000 HADC tokens exist
- **Gas cost:** Free (just reading data)

#### 4. `approve(address spender, uint256 amount)`
- **What it does:** Allows someone else to spend your tokens
- **Example:** Let a DeFi app use your tokens for trading
- **Gas cost:** ~46,000 gas

#### 5. `allowance(address owner, address spender)`
- **What it does:** Checks how much someone is allowed to spend
- **Example:** See how much a DeFi app can use
- **Gas cost:** Free (just reading data)

### Additional Functions I Added:

#### 1. `mint(address to, uint256 amount)`
- **What it does:** Creates new tokens (owner only)
- **Why useful:** For growing the token supply over time
- **Security:** Only the contract owner can mint

#### 2. `burn(uint256 amount)`
- **What it does:** Destroys your own tokens
- **Why useful:** Reduces total supply, makes remaining tokens more valuable
- **Security:** You can only burn your own tokens

#### 3. `batchTransfer(address[] recipients, uint256[] amounts)`
- **What it does:** Sends tokens to multiple people in one transaction
- **Why useful:** Perfect for airdrops or paying multiple employees
- **Gas efficiency:** Much cheaper than multiple individual transfers

### Security Features:
- ✅ **OpenZeppelin Integration:** Uses battle-tested, secure code
- ✅ **Access Control:** Only owner can mint new tokens
- ✅ **Input Validation:** Prevents invalid operations
- ✅ **Overflow Protection:** Solidity 0.8.24 prevents number overflow bugs

---

## 🎯 Smart Contract Address

**Contract Address:** `0x3a4f90cE2023615A06DA1c1E7714eFEA2B926Ae7`

**Where to see it:** https://sepolia.etherscan.io/address/0x3a4f90cE2023615A06DA1c1E7714eFEA2B926Ae7

**What you can see there:**
- ✅ Contract source code (if verified)
- ✅ All transactions made with the contract
- ✅ Current token balances
- ✅ Contract creation details

**Contract Details:**
- **Name:** HADC Token
- **Symbol:** HADC
- **Decimals:** 18 (like ETH)
- **Initial Supply:** 1,000,000 tokens
- **Network:** Ethereum Sepolia Testnet
- **Deployed by:** `0x24562083d6460259F0E916d684A211A91163121e`

---

## 🔗 On-Chain Transfer Links

I successfully tested token transfers! Here are the actual blockchain transactions:

### Transfer #1: Basic Token Transfer
- **Amount:** 100 HADC tokens
- **From:** Deployer (`0x24562083d6460259F0E916d684A211A91163121e`)
- **To:** Test recipient (`0xcd3B766CCDd6AE721141F452C550Ca635964ce71`)
- **Transaction Hash:** `0xa29250a3145a299f65904a3258a3d7a43e27684b8ececc5dcfb975cb32c35dc5`
- **Block Explorer Link:** https://sepolia.etherscan.io/tx/0xa29250a3145a299f65904a3258a3d7a43e27684b8ececc5dcfb975cb32c35dc5
- **Gas Used:** 34,510 gas
- **Status:** ✅ Success

### Transfer #2: Batch Transfer
- **Amount:** 50 HADC tokens
- **Method:** Batch transfer (testing the custom function)
- **Transaction Hash:** `0xc01e646420e083420e16950670f54abda8763d310b47694acf3bccf99308b92f`
- **Block Explorer Link:** https://sepolia.etherscan.io/tx/0xc01e646420e083420e16950670f54abda8763d310b47694acf3bccf99308b92f
- **Gas Used:** Additional gas for batch operation
- **Status:** ✅ Success

**What these transactions prove:**
- ✅ Contract is live and working on Ethereum
- ✅ Token transfers function correctly
- ✅ Both regular and batch transfers work
- ✅ Gas optimization is working
- ✅ All security measures are in place

---

## 🎉 Challenge Completion Summary

**What I Delivered:**
- ✅ **Smart Contract:** Fully functional ERC20 token with extra features
- ✅ **Deployment:** Successfully deployed to Ethereum Sepolia testnet
- ✅ **Testing:** Comprehensive test 
- ✅ **Documentation:** Complete walkthrough and setup guide
- ✅ **On-Chain Proof:** Real blockchain transactions demonstrating functionality
- ✅ **Security:** Battle-tested OpenZeppelin implementation

**Technical Achievements:**
- ✅ Used industry-standard ERC20 implementation
- ✅ Added practical features (minting, burning, batch transfers)
- ✅ Implemented proper access controls
- ✅ Optimized gas usage
- ✅ Comprehensive error handling
- ✅ Full test coverage

---

## 🛠️ How to Use This Project

**If you want to deploy your own version:**

1. **Clone the repository**
2. **Install dependencies:** `npm install`
3. **Set up environment:** Copy `.env.example` to `.env` and fill in your values
4. **Run tests:** `npm test`
5. **Deploy:** `npm run deploy:sepolia`
6. **Test transfers:** `npm run test-transfer`

**That's it!** You'll have your own ERC20 token deployed on Ethereum.

---



*Let's Build.* 🚀
