import AmbassadorCard from '../components/AmbassadorCard';
import { useMemo } from 'react';

export default function AmbassadorsPage() {
    // Placeholder image URL for the NFT avatar
    const NFT_PLACEHOLDER_URL = 'https://i.imgur.com/8F8QyXh.png'; 

    const ambassadors = useMemo(() => [
        { name: 'cynthontheblock', role: 'Advisor', expertise: 'Blockchain expert', imageUrl: NFT_PLACEHOLDER_URL },
        { name: 'cypherpunk', role: 'Builder', expertise: 'Solana Dev', imageUrl: NFT_PLACEHOLDER_URL },
        { name: 'cryptoking', role: 'Marketer', expertise: 'Community Lead', imageUrl: NFT_PLACEHOLDER_URL },
        { name: 'solanaguru', role: 'Advisor', expertise: 'Solana Expert', imageUrl: NFT_PLACEHOLDER_URL },
        { name: 'tokenmaster', role: 'Builder', expertise: 'Tokenomics', imageUrl: NFT_PLACEHOLDER_URL },
        { name: 'web3wiz', role: 'Marketer', expertise: 'Content Creator', imageUrl: NFT_PLACEHOLDER_URL },
    ], []);

    return (
        <main className="pt-20 pb-20">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl">🎯</span>
                        <h1 className="text-3xl md:text-4xl font-light text-white">xCombinator <span className="font-normal">Ambassadors</span></h1>
                    </div>
                    <p className="text-xc-gray/70">
                        Ambassadors are trusted builders pioneering new projects with real expertise.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ambassadors.map((ambassador, i) => (
                        <AmbassadorCard 
                            key={i} 
                            name={ambassador.name} 
                            role={ambassador.role} 
                            expertise={ambassador.expertise}
                            imageUrl={ambassador.imageUrl}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}