const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying HADCToken contract...");

  // Get the contract factory
  const HADCToken = await ethers.getContractFactory("HADCToken");

  // Deploy the contract
  const hadcToken = await HADCToken.deploy();

  // Wait for deployment to complete
  await hadcToken.deployed();

  const contractAddress = hadcToken.address;
  console.log("HADCToken deployed to:", contractAddress);

  // Get the deployer's address
  const [deployer] = await ethers.getSigners();
  console.log("Deployed by:", deployer.address);

  // Get initial balance
  const balance = await hadcToken.balanceOf(deployer.address);
  console.log("Deployer balance:", ethers.utils.formatEther(balance), "HADC");

  // Verify contract on Etherscan/Polygonscan (if API key is provided)
  try {
    console.log("Verifying contract...");
    await hre.run("verify:verify", {
      address: contractAddress,
      constructorArguments: [],
    });
    console.log("Contract verified successfully!");
  } catch (error) {
    console.log("Verification failed:", error.message);
  }

  return contractAddress;
}

// Execute the deployment
main()
  .then((address) => {
    console.log("Deployment completed successfully!");
    console.log("Contract address:", address);
    process.exit(0);
  })
  .catch((error) => {
    console.error("Deployment failed:", error);
    process.exit(1);
  });
