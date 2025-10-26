const {
    Connection, PublicKey, clusterApiUrl, Keypair, LAMPORTS_PER_SOL
} = require('@solana/web3.js');

const wallet = new Keypair();
const publicKey = new PublicKey(wallet.publicKey);
const secretKey = wallet._keypair.secretKey; 

console.log('Public Key:', publicKey.toString());
console.log('Secret Key:', secretKey.toString());

const getWalletBalance = async () => {
    try {
        const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
        const balance = await connection.getBalance(publicKey);
        console.log(`Wallet balance: ${balance / LAMPORTS_PER_SOL} SOL`);
    } catch (err) {
        console.error(err);
    }
}
const airDropSol = async () => {
    try {
        const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
        console.log('Airdropping 2 SOL...');         
        const fromAirDropSignature = await connection.requestAirdrop(
            publicKey,
            2 * LAMPORTS_PER_SOL
        );
        await connection.confirmTransaction(fromAirDropSignature);
    } catch (err) {
        console.error(err);
    }
}

const main = async () => {
    await getWalletBalance();
    await airDropSol();
    await getWalletBalance();
}   
main();