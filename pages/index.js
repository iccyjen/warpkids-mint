import { useEffect, useState } from 'react'
import { ethers } from 'ethers'

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS
const RPC = process.env.NEXT_PUBLIC_BASE_RPC
const PRICE_WEI = ethers.parseUnits('0.00015','ether') // 0.00015 ETH

const ABI = [
  "function mint() external payable",
  "function hasMinted(address) view returns (bool)",
  "function owner() view returns (address)"
]

export default function Home() {
  const [address, setAddress] = useState(null)
  const [provider, setProvider] = useState(null)
  const [hasMinted, setHasMinted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    if (!window.ethereum) return
    const p = new ethers.BrowserProvider(window.ethereum)
    setProvider(p)
    p.getSigner().getAddress().then(addr=>setAddress(addr)).catch(()=>{})
  },[])

  async function connect() {
    if (!window.ethereum) return alert('Please install MetaMask')
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      const p = new ethers.BrowserProvider(window.ethereum)
      const signer = await p.getSigner()
      const addr = await signer.getAddress()
      setProvider(p)
      setAddress(addr)
      checkMint(addr, p)
    }catch(e){ console.error(e); alert('Could not connect wallet') }
  }

  async function checkMint(addr, p){
    try{
      const rpcProvider = new ethers.JsonRpcProvider(RPC)
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, rpcProvider)
      const minted = await contract.hasMinted(addr)
      setHasMinted(!!minted)
    }catch(e){ console.error('checkMint',e) }
  }

  async function handleMint(){
    if (!provider) return alert('Connect wallet first')
    setLoading(true)
    try{
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
      const tx = await contract.mint({ value: PRICE_WEI })
      await tx.wait()
      alert('Mint successful!')
      setHasMinted(true)
    }catch(e){ console.error(e); alert('Mint failed: '+(e?.message||e)) }
    setLoading(false)
  }

  return (
    <main>
      <div className="card">
        <div className="row">
          <div className="left">
            <div className="muted">WarpKids</div>
            <div className="title">Mint WarpKids — 1 per wallet</div>
            <div className="muted">Price: 0.00015 ETH (Base)</div>
            <div style={{marginTop:16}}>
              {address ? (
                <div className="muted">Connected: {address}</div>
              ) : (
                <button className="btn" onClick={connect}>Connect Wallet</button>
              )}
            </div>

            <div style={{marginTop:18}}>
              <button className="btn" onClick={handleMint} disabled={loading || hasMinted}>
                {hasMinted ? 'Already minted' : loading ? 'Minting...' : 'Mint 0.00015 ETH'}
              </button>
            </div>

            <div style={{marginTop:12}} className="muted">
              After mint, check your wallet or OpenSea / Base NFT explorers.
            </div>
          </div>

          <div className="right">
            <div className="imgwrap">
              <img src="/njSL5pN1_400x400.jpg" alt="WarpKids" style={{width:220,height:220,borderRadius:12}}/>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
