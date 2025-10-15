import React from 'react';

const NftAvatarPlaceholder = ({ imageUrl, alt }) => {
    return (
        // The outer div creates the border and padding
        <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-gray-900 border-2 border-white/10 p-1">
            {/* The inner div handles the image display and cropping */}
            <div className='w-full h-full rounded-full bg-cover bg-center' style={{ 
                backgroundImage: `url('${imageUrl}')`, 
                backgroundSize: '120%', 
                backgroundPosition: 'center'
                }}
                role="img"
                aria-label={alt}
            >
            </div>
        </div>
    );
};

export default NftAvatarPlaceholder;