const { ethers } = require("hardhat");

async function main() {
  // Replace with your deployed contract address
  const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || "0x...";
  
  if (CONTRACT_ADDRESS === "0x...") {
    console.error("Please set CONTRACT_ADDRESS environment variable or update the script");
    process.exit(1);
  }

  console.log("Testing HADCToken transfer functionality...");
  console.log("Contract address:", CONTRACT_ADDRESS);

  // Get the contract instance
  const HADCToken = await ethers.getContractFactory("HADCToken");
  const hadcToken = HADCToken.attach(CONTRACT_ADDRESS);

  // Get signers
  const [deployer, recipient] = await ethers.getSigners();
  console.log("Deployer address:", deployer.address);
  console.log("Recipient address:", recipient.address);

  // Check initial balances
  const deployerBalance = await hadcToken.balanceOf(deployer.address);
  const recipientBalance = await hadcToken.balanceOf(recipient.address);
  
  console.log("Deployer balance:", ethers.utils.formatEther(deployerBalance), "HADC");
  console.log("Recipient balance:", ethers.utils.formatEther(recipientBalance), "HADC");

  // Transfer tokens
  const transferAmount = ethers.utils.parseEther("100"); // Transfer 100 HADC tokens
  console.log(`Transferring ${ethers.utils.formatEther(transferAmount)} HADC tokens...`);

  const tx = await hadcToken.transfer(recipient.address, transferAmount);
  console.log("Transfer transaction hash:", tx.hash);
  
  // Wait for transaction to be mined
  const receipt = await tx.wait();
  console.log("Transaction confirmed in block:", receipt.blockNumber);
  console.log("Gas used:", receipt.gasUsed.toString());

  // Check final balances
  const finalDeployerBalance = await hadcToken.balanceOf(deployer.address);
  const finalRecipientBalance = await hadcToken.balanceOf(recipient.address);
  
  console.log("Final deployer balance:", ethers.utils.formatEther(finalDeployerBalance), "HADC");
  console.log("Final recipient balance:", ethers.utils.formatEther(finalRecipientBalance), "HADC");

  // Test batch transfer
  console.log("\nTesting batch transfer...");
  const batchRecipients = [recipient.address];
  const batchAmounts = [ethers.utils.parseEther("50")];
  
  const batchTx = await hadcToken.batchTransfer(batchRecipients, batchAmounts);
  console.log("Batch transfer transaction hash:", batchTx.hash);
  
  const batchReceipt = await batchTx.wait();
  console.log("Batch transfer confirmed in block:", batchReceipt.blockNumber);

  console.log("Transfer tests completed successfully!");
}

main()
  .then(() => {
    console.log("All tests completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Test failed:", error);
    process.exit(1);
  });
