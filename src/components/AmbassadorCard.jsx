import NftAvatarPlaceholder from './Shared/NftAvatarPlaceholder';

export default function AmbassadorCard({ name, role, expertise, imageUrl }) {
    return (
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-colors backdrop-blur-sm">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <NftAvatarPlaceholder 
                        imageUrl={imageUrl} 
                        alt={`${name}'s avatar`}
                    />
                    
                    <div>
                        <span className="text-xs text-xc-gray/40 mb-1 block">xAmbassador</span> 
                        <div className="font-medium text-white">{name}</div>
                        <div className="flex flex-wrap gap-2 mt-1">
                            <span className="text-xs bg-white/5 px-2 py-1 rounded text-xc-gray/60 border border-white/10">{role}</span>
                            <span className="text-xs bg-white/5 px-2 py-1 rounded text-xc-gray/60 border border-white/10">{expertise}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}