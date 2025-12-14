// scripts/deploy.ts
import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [deployer] = await ethers.getSigners();
  console.log("Déploiement avec le compte:", deployer.address);

  // Adresses fictives pour le déploiement local
  const USDC_ADDRESS = "0x0000000000000000000000000000000000000001";
  const AAVE_LENDING_ADDRESS = "0x0000000000000000000000000000000000000002";
  const WBTC_ADDRESS = "0x0000000000000000000000000000000000000003";

  const EverVault = await ethers.getContractFactory("EverVault");
  const everVault = await EverVault.deploy(USDC_ADDRESS, AAVE_LENDING_ADDRESS, WBTC_ADDRESS);
  await everVault.waitForDeployment();
  console.log("EverVault déployé à:", await everVault.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
