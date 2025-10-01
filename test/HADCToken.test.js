const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HADCToken", function () {
  let hadcToken;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const HADCToken = await ethers.getContractFactory("HADCToken");
    hadcToken = await HADCToken.deploy();
    await hadcToken.deployed();
  });

  describe("Deployment", function () {
    it("Should set the correct name and symbol", async function () {
      expect(await hadcToken.name()).to.equal("HADC Token");
      expect(await hadcToken.symbol()).to.equal("HADC");
    });

    it("Should set the correct decimals", async function () {
      expect(await hadcToken.decimals()).to.equal(18);
    });

    it("Should mint initial supply to owner", async function () {
      const ownerBalance = await hadcToken.balanceOf(owner.address);
      const expectedSupply = ethers.utils.parseEther("1000000"); // 1 million tokens
      expect(ownerBalance.toString()).to.equal(expectedSupply.toString());
    });

    it("Should set the correct total supply", async function () {
      const totalSupply = await hadcToken.totalSupply();
      const expectedSupply = ethers.utils.parseEther("1000000"); // 1 million tokens
      expect(totalSupply.toString()).to.equal(expectedSupply.toString());
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      const transferAmount = ethers.utils.parseEther("100");
      
      await hadcToken.transfer(addr1.address, transferAmount);
      
      const addr1Balance = await hadcToken.balanceOf(addr1.address);
      expect(addr1Balance.toString()).to.equal(transferAmount.toString());
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const transferAmount = ethers.utils.parseEther("2000000"); // More than total supply
      
      try {
        await hadcToken.transfer(addr1.address, transferAmount);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });

    it("Should update balances after transfers", async function () {
      const transferAmount = ethers.utils.parseEther("100");
      
      const initialOwnerBalance = await hadcToken.balanceOf(owner.address);
      const initialAddr1Balance = await hadcToken.balanceOf(addr1.address);
      
      await hadcToken.transfer(addr1.address, transferAmount);
      
      const finalOwnerBalance = await hadcToken.balanceOf(owner.address);
      const finalAddr1Balance = await hadcToken.balanceOf(addr1.address);
      
      expect(finalOwnerBalance.toString()).to.equal(initialOwnerBalance.sub(transferAmount).toString());
      expect(finalAddr1Balance.toString()).to.equal(initialAddr1Balance.add(transferAmount).toString());
    });
  });

  describe("Batch Transfer", function () {
    it("Should transfer tokens to multiple addresses", async function () {
      const recipients = [addr1.address, addr2.address];
      const amounts = [ethers.utils.parseEther("50"), ethers.utils.parseEther("75")];
      
      await hadcToken.batchTransfer(recipients, amounts);
      
      const addr1Balance = await hadcToken.balanceOf(addr1.address);
      const addr2Balance = await hadcToken.balanceOf(addr2.address);
      
      expect(addr1Balance.toString()).to.equal(amounts[0].toString());
      expect(addr2Balance.toString()).to.equal(amounts[1].toString());
    });

    it("Should fail if arrays length mismatch", async function () {
      const recipients = [addr1.address, addr2.address];
      const amounts = [ethers.utils.parseEther("50")]; // Only one amount for two recipients
      
      try {
        await hadcToken.batchTransfer(recipients, amounts);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint new tokens", async function () {
      const mintAmount = ethers.utils.parseEther("1000");
      const initialBalance = await hadcToken.balanceOf(addr1.address);
      
      await hadcToken.mint(addr1.address, mintAmount);
      
      const finalBalance = await hadcToken.balanceOf(addr1.address);
      expect(finalBalance.toString()).to.equal(initialBalance.add(mintAmount).toString());
    });

    it("Should not allow non-owner to mint", async function () {
      const mintAmount = ethers.utils.parseEther("1000");
      
      try {
        await hadcToken.connect(addr1).mint(addr1.address, mintAmount);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });
  });

  describe("Burning", function () {
    it("Should allow users to burn their own tokens", async function () {
      const burnAmount = ethers.utils.parseEther("100");
      const initialBalance = await hadcToken.balanceOf(owner.address);
      
      await hadcToken.burn(burnAmount);
      
      const finalBalance = await hadcToken.balanceOf(owner.address);
      expect(finalBalance.toString()).to.equal(initialBalance.sub(burnAmount).toString());
    });

    it("Should fail if trying to burn more tokens than balance", async function () {
      const burnAmount = ethers.utils.parseEther("2000000"); // More than total supply
      
      try {
        await hadcToken.burn(burnAmount);
        expect.fail("Expected transaction to revert");
      } catch (error) {
        expect(error.message).to.include("revert");
      }
    });
  });
});
