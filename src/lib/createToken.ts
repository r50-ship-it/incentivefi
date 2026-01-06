// src/lib/createToken.ts
import * as web3 from '@solana/web3.js';
import * as splToken from '@solana/spl-token';

export const createRealToken = async (
  provider: any,
  name: string,
  symbol: string,
  imageUrl: string = 'https://via.placeholder.com/400'
) => {
  const connection = new web3.Connection('https://api.devnet.solana.com', 'confirmed');

  const fromWallet = provider.publicKey;
  const mint = web3.Keypair.generate();

  const mintRent = await splToken.getMinimumBalanceForRentExemptMint(connection);

  const createAccountIx = web3.SystemProgram.createAccount({
    fromPubkey: fromWallet,
    newAccountPubkey: mint.publicKey,
    space: splToken.MINT_SIZE,
    lamports: mintRent,
    programId: splToken.TOKEN_PROGRAM_ID,
  });

  const initMintIx = splToken.createInitializeMintInstruction(
    mint.publicKey,
    6,
    fromWallet,
    fromWallet
  );

  const transaction = new web3.Transaction().add(createAccountIx, initMintIx);

  const { blockhash } = await connection.getLatestBlockhash();
  transaction.recentBlockhash = blockhash;
  transaction.feePayer = fromWallet;

  transaction.partialSign(mint);

  const signed = await provider.signTransaction(transaction);
  const txid = await connection.sendRawTransaction(signed.serialize());
  await connection.confirmTransaction(txid);

  return {
    mint: mint.publicKey.toString(),
    explorer: `https://explorer.solana.com/address/${mint.publicKey.toString()}?cluster=devnet`,
    txExplorer: `https://explorer.solana.com/tx/${txid}?cluster=devnet`,
  };
};