import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send, Link as LinkIcon, Share2, Check } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { buildRecipeShareData } from '../../utils/shareUrl';

// Custom SVG Icons for brands not in old lucide-react version
const FacebookIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export function ShareModal({ isOpen, onClose, recipe }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setCopied(false);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !recipe) return null;

  const shareData = buildRecipeShareData(recipe);
  if (!shareData) return null;

  const { title, text, url } = shareData;

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        toast.success("Link copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Fallback
        const textArea = document.createElement("textarea");
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setCopied(true);
        toast.success("Link copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: url,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          toast.error("Error sharing to device");
        }
      }
    } else {
      toast("Native share not supported on this device.");
    }
  };

  // URL Encoders for social links
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + '\n\n' + url)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-sm sm:max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">Share Recipe</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-bg-base text-text-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-4 gap-y-6 gap-x-2 sm:gap-4 mb-6">
            
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
              </div>
              <span className="text-xs font-medium text-text-secondary group-hover:text-text-primary">WhatsApp</span>
            </a>

            <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-[#0088cc]/10 flex items-center justify-center group-hover:bg-[#0088cc]/20 transition-colors">
                <Send className="w-5 h-5 text-[#0088cc] ml-1" />
              </div>
              <span className="text-xs font-medium text-text-secondary group-hover:text-text-primary">Telegram</span>
            </a>

            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-[#1877F2]/10 flex items-center justify-center group-hover:bg-[#1877F2]/20 transition-colors">
                <FacebookIcon className="w-6 h-6 text-[#1877F2]" />
              </div>
              <span className="text-xs font-medium text-text-secondary group-hover:text-text-primary">Facebook</span>
            </a>

            <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                <TwitterIcon className="w-5 h-5 text-black" />
              </div>
              <span className="text-xs font-medium text-text-secondary group-hover:text-text-primary">X</span>
            </a>

            {navigator.share && (
              <button onClick={handleNativeShare} className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-700" />
                </div>
                <span className="text-xs font-medium text-text-secondary group-hover:text-text-primary">More</span>
              </button>
            )}
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LinkIcon className="h-4 w-4 text-text-secondary" />
            </div>
            <input
              type="text"
              readOnly
              value={url}
              className="w-full bg-bg-base border border-border text-text-secondary text-sm rounded-xl py-3 pl-10 pr-24 focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="absolute inset-y-1 right-1 px-4 flex items-center gap-1.5 bg-white border border-border hover:bg-gray-50 rounded-lg text-sm font-semibold transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-600">Copied</span>
                </>
              ) : (
                <>
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
