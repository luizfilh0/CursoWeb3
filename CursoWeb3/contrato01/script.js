const proxyAddress = "0x6c3C421BE5d4425594caeB7C9e369C0Dd8f58289";
const abi = [

    [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_implementation",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"stateMutability": "payable",
		"type": "fallback"
	},
	{
		"inputs": [],
		"name": "admin",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nova",
				"type": "address"
			}
		],
		"name": "atualizacaoImplementacao",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "implementation",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"stateMutability": "payable",
		"type": "receive"
	}
]

];
let contract;
async function conectarContrato() {
    if (typeof window.ethereum === "undefined") {
        alert("Metamask não detectada.");
        return;
    }
    await window.ethereum.request({ method: "eth_requestAccounts" });
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    contract = new ethers.Contract(proxyAddress, abi, signer);
    const valor = await contract.numero();
    document.getElementById("numero").textContent = valor.toString();
}

async function incrementar() {
    if (!contract) return;
    const tx = await contract.incrementar();
    await tx.wait();
    conectarContrato();
}
conectarContrato();
