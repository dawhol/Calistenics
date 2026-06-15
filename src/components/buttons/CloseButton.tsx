// src/components/ui/buttons/CloseButton.tsx
'use client';

type CloseButtonProps = {
    onClose: () => void;
}

export default function CloseButton({ onClose }: CloseButtonProps) {
    return (
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white px-4 py-2 rounded-full text-xl font-bold transition-colors"
        >
            ✕
        </button>
    );
}

