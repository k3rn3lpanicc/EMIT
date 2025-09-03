import hre from 'hardhat';

async function main() {
	const FirstFactory = await hre.ethers.getContractFactory('SimpleCall');
	const first = await FirstFactory.deploy({
		value: '10000000000000000000',
	});
	await first.waitForDeployment();
	console.log('First deployed to:', first.target);

	const SecondFactory = await hre.ethers.getContractFactory('SimpleBankSystem');
	const second = await SecondFactory.deploy({
		value: '20000000000000000000',
	});
	await second.waitForDeployment();
	console.log('Second deployed to:', second.target);

	const ThirdFactory = await hre.ethers.getContractFactory('SimpleBankSystemV2');
	const third = await ThirdFactory.deploy({
		value: '30000000000000000000',
	});
	await third.waitForDeployment();
	console.log('Third deployed to:', third.target);

	const FourthFactory = await hre.ethers.getContractFactory('WannaForceMe');
	const fourth = await FourthFactory.deploy({
		value: '40000000000000000000',
	});
	await fourth.waitForDeployment();
	console.log('Fourth deployed to:', fourth.target);

	const FiveFactory = await hre.ethers.getContractFactory('SimpleBankSystemV3');
	const five = await FiveFactory.deploy({
		value: '50000000000000000000',
	});
	await five.waitForDeployment();
	console.log('Five deployed to:', five.target);

	const SixFactory = await hre.ethers.getContractFactory('GuessTheNumberGame');
	const six = await SixFactory.deploy({
		value: '60000000000000000000',
	});
	await six.waitForDeployment();
	console.log('Six deployed to:', six.target);

	const SevenFactory = await hre.ethers.getContractFactory('BetYouCantGuessThis');
	const seven = await SevenFactory.deploy('farzandeAdabBashNaFarzandePedar!', {
		value: '70000000000000000000',
	});
	await seven.waitForDeployment();
	console.log('Seven deployed to:', seven.target);

	const EightFactory = await hre.ethers.getContractFactory('ArraySimple');
	const eight = await EightFactory.deploy({
		value: '80000000000000000000',
	});
	await eight.waitForDeployment();
	console.log('Eight deployed to:', eight.target);

	const NineFactory = await hre.ethers.getContractFactory('LibraryStorage');
	const nine = await NineFactory.deploy({
		value: '90000000000000000000',
	});
	await nine.waitForDeployment();
	console.log('Nine deployed to:', nine.target);

	const TenFactory = await hre.ethers.getContractFactory('LastProblem');
	const ten = await TenFactory.deploy({
		value: '100000000000000000000',
	});
	await ten.waitForDeployment();
	console.log('Ten deployed to:', ten.target);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
