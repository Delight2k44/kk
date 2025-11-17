import React, { useEffect } from 'react';
import CloseIcon from './icons/CloseIcon';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videoUrl }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-labelledby="video-modal-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div
        className={`relative bg-black rounded-lg shadow-xl overflow-hidden w-full max-w-4xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'scale-100' : 'scale-95'
        }`}
        onClick={(e) => e.stopPropagation()} // Prevents modal from closing when clicking inside
      >
        <h2 id="video-modal-title" className="sr-only">
            Commitment Video
        </h2>
        {isOpen && ( // Only render iframe when open to trigger autoplay and for performance
          <>
            <button
              onClick={onClose}
              className="absolute top-2 right-2 p-2 text-white bg-black/30 rounded-full hover:text-orange-500 hover:bg-black/50 transition-all z-10"
              aria-label="Close video player"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
            <div className="aspect-video">
              <iframe
                src={videoUrl}
                title="Nyaluvhani Holdings Commitment Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VideoModal;
