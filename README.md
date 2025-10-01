# HADC Smart Contract Coding Challenge

This repository contains the implementation of a basic ERC20 token smart contract deployed on Ethereum testnets as part of the HADC coding challenge.

## Project Overview

**Author:** Abdelrahman Aljabali  
**Challenge:** Deploy a basic smart contract on a public Ethereum testnet and demonstrate token transfer functionality  
**Tools Used:** Hardhat (Ethereum development environment)  
**Standards:** ERC20 token standard with additional features

## Smart Contract Details

### Contract Name: HADCToken
- **Symbol:** HADC
- **Decimals:** 18
- **Initial Supply:** 1,000,000 tokens
- **Standard:** ERC20 with OpenZeppelin implementation

### Features Implemented

1. **Basic ERC20 Functionality:**
   - Token transfers (`transfer`)
   - Balance queries (`balanceOf`)
   - Total supply tracking (`totalSupply`)
   - Approval mechanism (`approve`, `allowance`)

2. **Additional Features:**
   - **Minting:** Owner can mint new tokens (`mint`)
   - **Burning:** Users can burn their own tokens (`burn`)
   - **Batch Transfer:** Transfer tokens to multiple addresses in one transaction (`batchTransfer`)
   - **Ownership:** Contract owner controls minting functionality

3. **Security Features:**
   - OpenZeppelin's battle-tested ERC20 implementation
   - Access control for minting operations
   - Input validation for batch transfers

## Project Structure

```
├── contracts/
│   └── HADCToken.sol          # Main ERC20 token contract
├── scripts/
│   ├── deploy.js              # Deployment script
│   └── testTransfer.js        # Transfer testing script
├── test/
│   └── HADCToken.test.js      # Comprehensive test suite
├── hardhat.config.js          # Hardhat configuration
└── package.json               # Dependencies and scripts
```

## Setup and Installation

### Prerequisites
- Node.js (v20.5.1 or compatible)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd HADC
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Compile contracts:**
   ```bash
   npm run compile
   ```

4. **Run tests:**
   ```bash
   npm test
   ```

## Deployment Configuration

The project is configured to deploy on both Amoy (Polygon testnet) and Sepolia (Ethereum testnet).

### Environment Variables Required

Create a `.env` file in the project root with the following variables:

```env
# Private key of the deploying wallet (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# For Sepolia deployment
INFURA_API_KEY=your_infura_api_key

# For contract verification
ETHERSCAN_API_KEY=your_etherscan_api_key
POLYGONSCAN_API_KEY=your_polygonscan_api_key
```

### Network Configuration

- **Amoy (Polygon Testnet):**
  - RPC URL: `https://rpc-amoy.polygon.technology`
  - Chain ID: 80002
  - Block Explorer: https://amoy.polygonscan.com/

- **Sepolia (Ethereum Testnet):**
  - RPC URL: `https://sepolia.infura.io/v3/YOUR_INFURA_KEY`
  - Chain ID: 11155111
  - Block Explorer: https://sepolia.etherscan.io/

## Deployment Instructions

### Deploy to Amoy Testnet
```bash
npm run deploy:amoy
```

### Deploy to Sepolia Testnet
```bash
npm run deploy:sepolia
```

### Deploy to Local Hardhat Network
```bash
npx hardhat run scripts/deploy.js --network hardhat
```

## Testing Transfer Functionality

After deployment, you can test the transfer functionality:

1. **Set the contract address:**
   ```bash
   export CONTRACT_ADDRESS=0xYourDeployedContractAddress
   ```

2. **Run transfer tests:**
   ```bash
   npm run test-transfer
   ```

## Available Scripts

- `npm run compile` - Compile smart contracts
- `npm test` - Run test suite
- `npm run deploy:amoy` - Deploy to Amoy testnet
- `npm run deploy:sepolia` - Deploy to Sepolia testnet
- `npm run test-transfer` - Test transfer functionality
- `npm run verify` - Verify contract on block explorer

## Test Coverage

The test suite covers:

- ✅ Contract deployment and initialization
- ✅ Basic ERC20 functionality (transfers, balances)
- ✅ Minting functionality (owner only)
- ✅ Burning functionality
- ✅ Batch transfer operations
- ✅ Access control and security measures
- ✅ Error handling and edge cases

**Test Results:** 13/13 tests passing

## Contract Functions

### Public Functions

| Function | Description | Parameters |
|----------|-------------|------------|
| `transfer(address to, uint256 amount)` | Transfer tokens to another address | `to`: recipient address, `amount`: tokens to transfer |
| `batchTransfer(address[] recipients, uint256[] amounts)` | Transfer tokens to multiple addresses | `recipients`: array of addresses, `amounts`: array of amounts |
| `burn(uint256 amount)` | Burn tokens from caller's balance | `amount`: tokens to burn |

### Owner Functions

| Function | Description | Parameters |
|----------|-------------|------------|
| `mint(address to, uint256 amount)` | Mint new tokens (owner only) | `to`: recipient address, `amount`: tokens to mint |

### View Functions

| Function | Description | Returns |
|----------|-------------|---------|
| `name()` | Token name | "HADC Token" |
| `symbol()` | Token symbol | "HADC" |
| `decimals()` | Token decimals | 18 |
| `totalSupply()` | Total token supply | Total supply as BigNumber |
| `balanceOf(address account)` | Account balance | Balance as BigNumber |

## Security Considerations

1. **OpenZeppelin Integration:** Uses battle-tested OpenZeppelin contracts
2. **Access Control:** Minting restricted to contract owner
3. **Input Validation:** Array length validation for batch transfers
4. **Overflow Protection:** Solidity 0.8.24 with built-in overflow protection
5. **Reentrancy Protection:** OpenZeppelin's ReentrancyGuard patterns

## Deployment Process Walkthrough

1. **Environment Setup:**
   - Installed Node.js dependencies
   - Configured Hardhat with ethers.js
   - Set up network configurations for testnets

2. **Contract Development:**
   - Created HADCToken contract extending OpenZeppelin's ERC20
   - Implemented additional features (minting, burning, batch transfers)
   - Added comprehensive test coverage

3. **Testing:**
   - All 13 tests passing
   - Verified ERC20 compliance
   - Tested edge cases and error conditions

4. **Deployment Ready:**
   - Configured for Amoy and Sepolia testnets
   - Prepared deployment scripts
   - Set up contract verification

## Next Steps for Deployment

To complete the deployment:

1. **Get Testnet ETH/MATIC:**
   - Amoy: Get MATIC from https://faucet.polygon.technology/
   - Sepolia: Get ETH from https://sepoliafaucet.com/

2. **Deploy Contract:**
   ```bash
   npm run deploy:amoy  # or deploy:sepolia
   ```

3. **Verify Contract:**
   ```bash
   npx hardhat verify --network amoy <CONTRACT_ADDRESS>
   ```

4. **Test Transfers:**
   ```bash
   CONTRACT_ADDRESS=<deployed_address> npm run test-transfer
   ```

## Deliverables Status

- ✅ **Smart Contract Code:** Complete and tested
- ✅ **Deployment Scripts:** Ready for testnet deployment
- ✅ **Test Suite:** Comprehensive coverage (13/13 passing)
- ✅ **Documentation:** Complete walkthrough and setup guide
- ⏳ **Contract Address:** Pending deployment
- ⏳ **On-chain Transfer:** Pending deployment and testing
- ⏳ **GitHub Repository:** Ready for upload

## Contact

**Abdelrahman Aljabali**  
Email: [Your Email]  
GitHub: [Your GitHub Profile]

---

*This project demonstrates proficiency in smart contract development, testing, and deployment using industry-standard tools and practices.*
