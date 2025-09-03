import { HardhatUserConfig } from 'hardhat/config';
import '@nomicfoundation/hardhat-toolbox';

const config: HardhatUserConfig = {
	solidity: '0.8.20',
	networks: {
		custom: {
			url: process.env.CUSTOM_RPC_URL || 'http://localhost:8545',
			accounts: [
				'043385381c5035ba8f3f3092b0ab042a7e33f71b87a5394c502d516efbf49754',
			],
		},
		hardhat: {
			chainId: 121212,
			accounts: [
				{
					privateKey: '043385381c5035ba8f3f3092b0ab042a7e33f71b87a5394c502d516efbf49754',
					balance: '1000000000000000000000',
				},
				{
					privateKey: '8ce70567684b6ac904c346da85276ed037785ccadab17df9832b1d2d30733b89',
					balance: '10000000000000000000',
				},
			],
		},
	},
};

export default config;
