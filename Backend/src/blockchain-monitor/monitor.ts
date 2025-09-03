import { ethers } from 'ethers';

/**
 * Interface representing a blockchain user.
 */
interface BlockchainUser {
  walletAddress: string;
  rpcUrl: string;
  port: number;
}

/**
 * Interface representing user statistics.
 */
interface UserStat {
  walletAddress: string;
  balance: number;
  port: number;
  rpcUrl: string;
  solvedChallenges: number[];
}

/**
 * Creates and returns a provider based on the given RPC URL.
 * @param rpcUrl The RPC URL.
 * @returns A JsonRpcProvider instance.
 */
async function getProvider(rpcUrl: string) {
  const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
  return provider;
}

/**
 * Retrieves the wallet balance for a given blockchain user.
 * @param user The blockchain user.
 * @returns The balance as a BigNumber.
 */
async function getWalletBalance(user: BlockchainUser) {
  const provider = await getProvider(user.rpcUrl);
  const balance = await provider.getBalance(user.walletAddress);
  return balance;
}

/**
 * Sorts an array of user statistics in descending order based on balance.
 * @param users Array of UserStat objects.
 * @returns Sorted array of UserStat objects.
 */
function sortUsers(users: UserStat[]): UserStat[] {
  return users.sort((a, b) => b.balance - a.balance);
}

/**
 * Determines if a challenge is solved by checking the balance of the challenge contract.
 * @param user The blockchain user.
 * @param challengeContract The contract address.
 * @returns A promise that resolves to true if solved, otherwise false.
 */
async function isChallengeSolved(
  user: BlockchainUser,
  challengeContract: string,
) {
  const provider = await getProvider(user.rpcUrl);
  const balance = await provider.getBalance(challengeContract);
  return balance.eq(0);
}

/**
 * Retrieves the list of solved challenge numbers for a user.
 * @param user The blockchain user.
 * @returns A promise that resolves to an array of solved challenge numbers.
 */
async function getSolvedChallenges(user: BlockchainUser): Promise<number[]> {
  const challengeContractAddresses = process.env.CONTRACTS.split(',');
  const solvedChallenges = Promise.all(
    challengeContractAddresses.map(async (address, index) => {
      return {
        problemNumber: index + 1,
        solved: await isChallengeSolved(user, address),
      };
    }),
  );
  const challenges = await solvedChallenges;
  return challenges.flatMap(({ solved, problemNumber }) =>
    solved ? [problemNumber] : [],
  );
}

/**
 * Polls balances for an array of blockchain users, computes their stats, and sorts them.
 * @param users Array of BlockchainUser objects.
 * @returns A promise that resolves to an array of sorted UserStat objects.
 */
async function pollBalances(users: BlockchainUser[]): Promise<UserStat[]> {
  const userStats: UserStat[] = [];
  for (const user of users) {
    const balance = await getWalletBalance(user);
    const solvedChallenges = await getSolvedChallenges(user);
    userStats.push({
      walletAddress: user.walletAddress,
      balance:
        balance.div(ethers.BigNumber.from(10).pow(14)).toNumber() / 10000,
      port: user.port,
      solvedChallenges,
      rpcUrl: user.rpcUrl,
    });
  }
  return sortUsers(userStats);
}

export { pollBalances, BlockchainUser, UserStat };
