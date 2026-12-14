import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.getOrCreate();

const MAX_SUPPLY = ethers.parseEther("100000000");

async function deploy() {
  const [owner, alice] = await ethers.getSigners();
  const nexora = await ethers.deployContract("Nexora");
  return { nexora, owner, alice };
}

describe("Nexora", function () {
  it("has the right name, symbol and decimals", async function () {
    const { nexora } = await deploy();
    expect(await nexora.name()).to.equal("Nexora");
    expect(await nexora.symbol()).to.equal("NXR");
    expect(await nexora.decimals()).to.equal(18n);
  });

  it("mints the full MAX_SUPPLY to the deployer, who becomes owner", async function () {
    const { nexora, owner } = await deploy();
    expect(await nexora.MAX_SUPPLY()).to.equal(MAX_SUPPLY);
    expect(await nexora.totalSupply()).to.equal(MAX_SUPPLY);
    expect(await nexora.balanceOf(owner.address)).to.equal(MAX_SUPPLY);
    expect(await nexora.owner()).to.equal(owner.address);
  });

  it("transfers tokens between accounts", async function () {
    const { nexora, owner, alice } = await deploy();
    const amount = ethers.parseEther("1000");
    await expect(nexora.transfer(alice.address, amount)).to.changeTokenBalances(
      ethers,
      nexora,
      [owner, alice],
      [-amount, amount],
    );
  });

  it("rejects owner mint above MAX_SUPPLY", async function () {
    const { nexora, alice } = await deploy();
    await expect(nexora.mint(alice.address, 1n)).to.be.revertedWith(
      "Nexora: mint exceeds max supply",
    );
  });

  it("rejects mint from a non-owner", async function () {
    const { nexora, alice } = await deploy();
    await expect(nexora.connect(alice).mint(alice.address, 1n))
      .to.be.revertedWithCustomError(nexora, "OwnableUnauthorizedAccount")
      .withArgs(alice.address);
  });

  it("burns the caller's tokens and lowers total supply", async function () {
    const { nexora, owner } = await deploy();
    const amount = ethers.parseEther("500");
    await nexora.burn(amount);
    expect(await nexora.totalSupply()).to.equal(MAX_SUPPLY - amount);
    expect(await nexora.balanceOf(owner.address)).to.equal(MAX_SUPPLY - amount);
  });

  it("rejects burning more than the caller's balance", async function () {
    const { nexora, alice } = await deploy();
    await expect(nexora.connect(alice).burn(1n)).to.be.revertedWithCustomError(
      nexora,
      "ERC20InsufficientBalance",
    );
  });

  // Documents the known design: burned supply can be re-minted by the owner.
  it("lets the owner re-mint burned supply, but never above MAX_SUPPLY", async function () {
    const { nexora, alice } = await deploy();
    const amount = ethers.parseEther("500");
    await nexora.burn(amount);
    await nexora.mint(alice.address, amount);
    expect(await nexora.totalSupply()).to.equal(MAX_SUPPLY);
    await expect(nexora.mint(alice.address, 1n)).to.be.revertedWith(
      "Nexora: mint exceeds max supply",
    );
  });

  it("disables mint after ownership is renounced", async function () {
    const { nexora, owner } = await deploy();
    await nexora.burn(1n);
    await nexora.renounceOwnership();
    expect(await nexora.owner()).to.equal(ethers.ZeroAddress);
    await expect(nexora.mint(owner.address, 1n)).to.be.revertedWithCustomError(
      nexora,
      "OwnableUnauthorizedAccount",
    );
  });
});
