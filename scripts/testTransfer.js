const { ethers } = require("hardhat");

async function main() {
  // Use the deployed contract address
  const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || "0x3a4f90cE2023615A06DA1c1E7714eFEA2B926Ae7";
  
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
  const [deployer] = await ethers.getSigners();
  
  // Use recipient address from environment or default
  const recipientAddress = process.env.RECIPIENT_ADDRESS || "0xcd3B766CCDd6AE721141F452C550Ca635964ce71";
  console.log("Deployer address:", deployer.address);
  console.log("Recipient address:", recipientAddress);

  // Check initial balances
  const deployerBalance = await hadcToken.balanceOf(deployer.address);
  const recipientBalance = await hadcToken.balanceOf(recipientAddress);
  
  console.log("Deployer balance:", ethers.utils.formatEther(deployerBalance), "HADC");
  console.log("Recipient balance:", ethers.utils.formatEther(recipientBalance), "HADC");

  // Transfer tokens
  const transferAmount = ethers.utils.parseEther("500");
  console.log(`Transferring ${ethers.utils.formatEther(transferAmount)} HADC tokens...`);

  const tx = await hadcToken.transfer(recipientAddress, transferAmount);
  console.log("Transfer transaction hash:", tx.hash);
  
  // Wait for transaction to be mined
  const receipt = await tx.wait();
  console.log("Transaction confirmed in block:", receipt.blockNumber);
  console.log("Gas used:", receipt.gasUsed.toString());

  // Check final balances
  const finalDeployerBalance = await hadcToken.balanceOf(deployer.address);
  const finalRecipientBalance = await hadcToken.balanceOf(recipientAddress);
  
  console.log("Final deployer balance:", ethers.utils.formatEther(finalDeployerBalance), "HADC");
  console.log("Final recipient balance:", ethers.utils.formatEther(finalRecipientBalance), "HADC");

  // Test batch transfer
  // console.log("\nTesting batch transfer...");
  // const batchRecipients = [recipientAddress];
  // const batchAmounts = [ethers.utils.parseEther("50")];
  
  // const batchTx = await hadcToken.batchTransfer(batchRecipients, batchAmounts);
  //console.log("Batch transfer transaction hash:", batchTx.hash);
  
  // const batchReceipt = await batchTx.wait();
  //onsole.log("Batch transfer confirmed in block:", batchReceipt.blockNumber);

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
