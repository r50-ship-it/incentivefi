import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import WalletButton from '../../components/WalletButton';

const TokenPreviewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [tokenData, setTokenData] = useState<any>(null);

  useEffect(() => {
    const pathParts = location.pathname.split('/');
    const symbolFromUrl = pathParts[pathParts.length - 1].toUpperCase();

    const saved = localStorage.getItem('previewToken');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.tokenSymbol === symbolFromUrl) {
        setTokenData(parsed);
        return;
      }
    }

    // If no matching data, go back to launch
    navigate('/launch');
  }, [location.pathname, navigate]);

  if (!tokenData) {
    return (
      <div className="min-h-screen bg-[#0E1518] flex items-center justify-center">
        <p className="text-[#9FA6A3]">Loading token preview...</p>
      </div>
    );
  }

  const getInitials = (symbol: string) => symbol.slice(0, 3).toUpperCase();

  const fakeLiquidity = parseFloat(tokenData.initialLiquidity || '0.1') * 2;

  return (
    <div className="min-h-screen bg-[#0E1518]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0E1518] border-b border-[#2A3338]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
              <img 
                src="https://static.readdy.ai/image/97719340ed94173328dfb1241fbbf19e/51991647bb900b0ff0ac5e8230d485ae.png" 
                alt="IncentiveFi" 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg"
              />
              <span className="text-lg sm:text-xl font-semibold text-[#E9E1D8] tracking-tight">IncentiveFi</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-[#9FA6A3] hover:text-[#E9E1D8] transition-colors text-sm font-medium">
                Home
              </Link>
              <Link to="/launch" className="text-[#9FA6A3] hover:text-[#E9E1D8] transition-colors text-sm font-medium">
                Launch
              </Link>
              <WalletButton />
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-16 sm:pt-20">
        <section className="relative py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#1a0a2e] to-[#0E1518] overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-[#00D9FF]/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-[#9D00FF]/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#00D9FF] via-[#9D00FF] to-[#FF00E5] bg-clip-text text-transparent">
              Token Preview
            </h1>
            <p className="text-lg md:text-xl text-[#9FA6A3]">
              Your token is ready! Launch coming soon on Solana.
            </p>
          </div>
        </section>

        <section className="py-8 sm:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Link to="/launch" className="inline-flex items-center gap-2 text-sm text-[#9FA6A3] hover:text-[#E9E1D8] mb-8">
              ← Back to Launch
            </Link>

            <div className="bg-[#1A1A2E] border border-[#2A3338] rounded-3xl p-8 md:p-12 shadow-2xl">
              <div className="flex flex-col md:flex-row gap-10">
                {/* Logo */}
                <div className="flex-shrink-0 text-center md:text-left">
                  {tokenData.imageUrl ? (
                    <img 
                      src={tokenData.imageUrl} 
                      alt={tokenData.tokenName}
                      className="w-40 h-40 rounded-full object-cover border-4 border-[#00D9FF]/30 mx-auto md:mx-0"
                    />
                  ) : (
                    <div className="w-40 h-40 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#9D00FF] flex items-center justify-center text-white text-5xl font-bold mx-auto md:mx-0">
                      {getInitials(tokenData.tokenSymbol)}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-grow">
                  <h2 className="text-3xl font-bold text-[#E9E1D8] mb-2">{tokenData.tokenName}</h2>
                  <p className="text-2xl text-[#00D9FF] mb-6">${tokenData.tokenSymbol}</p>

                  {tokenData.description && (
                    <p className="text-[#9FA6A3] mb-8">{tokenData.description}</p>
                  )}

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="bg-[#0F0F1A] p-4 rounded-xl border border-[#2A3338]">
                      <p className="text-[#5F6A6E] text-sm">Supply</p>
                      <p className="text-xl font-bold text-[#E9E1D8]">1,000,000,000</p>
                    </div>
                    <div className="bg-[#0F0F1A] p-4 rounded-xl border border-[#2A3338]">
                      <p className="text-[#5F6A6E] text-sm">Initial Liquidity</p>
                      <p className="text-xl font-bold text-[#E9E1D8]">~{fakeLiquidity.toFixed(2)} SOL</p>
                    </div>
                  </div>

                  {/* Social links */}
                  {(tokenData.website || tokenData.twitter || tokenData.telegram) && (
                    <div className="flex gap-6 mb-8">
                      {tokenData.website && <a href={tokenData.website} target="_blank" className="text-2xl text-[#9FA6A3] hover:text-[#00D9FF]"><i className="ri-global-line"></i></a>}
                      {tokenData.twitter && <a href={tokenData.twitter} target="_blank" className="text-2xl text-[#9FA6A3] hover:text-[#00D9FF]"><i className="ri-twitter-x-line"></i></a>}
                      {tokenData.telegram && <a href={tokenData.telegram} target="_blank" className="text-2xl text-[#9FA6A3] hover:text-[#00D9FF]"><i className="ri-telegram-line"></i></a>}
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => navigator.clipboard.writeText(window.location.href)}
                      className="flex-1 py-4 bg-[#0F0F1A] border border-[#2A3338] rounded-xl text-[#E9E1D8] hover:border-[#00D9FF] transition"
                    >
                      Copy Link
                    </button>
                    <a 
                      href={`https://x.com/intent/tweet?text=Just launched ${tokenData.tokenName} ($ ${tokenData.tokenSymbol}) on IncentiveFi! Diamond hands only 💎&url=${window.location.href}`}
                      target="_blank"
                      rel="noopener"
                      className="flex-1 py-4 bg-gradient-to-r from-[#00D9FF] to-[#9D00FF] rounded-xl text-white font-bold text-center hover:scale-105 transition"
                    >
                      Share on X
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#05050A] border-t border-[#1A1A2E] mt-20 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-[#5F6A6E]">
          © 2025 IncentiveFi. Not financial advice. DYOR.
        </div>
      </footer>
    </div>
  );
};

export default TokenPreviewPage;