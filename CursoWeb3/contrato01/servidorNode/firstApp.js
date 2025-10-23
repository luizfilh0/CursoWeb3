const provider = new
ethers.JsonRpcProvider('https://sepolia.infura.io/v3/https://eth-mainnet.g.alchemy.com/v2/zl0Say_R_9Uvjx5N7u4AF');

const privateKey = "365be1838ca4559340c0d06d746d99cf8c7f7a3e8c629f64a17c236d1764ebab";
const wallet = new ethers.Wallet(privateKey, provider);

async function checkBalance(){
    const balance = await provider.getBalance(wallet.address);
    console.log("Saldo: ", ethers.formatEther(balance), "ETH");
}

async function sendTransaction(){
    const tx={
        to: "0x56c86c3a05f1f5708d77676dbd8c800e38189ef6",
        value: ethers.perseEther("0.01")
    };

    const response = await wallet.sendTransaction(tx);
    console.log ("Transação Enviada", responde.hash);
    await response.wait();
    console.log("Transação Confirmada!");
}

checkBalance(); 
sendTransaction();