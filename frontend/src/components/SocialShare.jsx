import React, { useState } from 'react';
import { Share2, Facebook, Twitter, Instagram, Link, Mail, MessageCircle, Copy, Check } from 'lucide-react';

const SocialShare = ({ product }) => {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentUrl = window.location.href;
  const shareText = `Check out this amazing fragrance: ${product.name} - ${product.description}`;

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + currentUrl)}`,
    email: `mailto:?subject=${encodeURIComponent(product.name)}&body=${encodeURIComponent(shareText + '\n\n' + currentUrl)}`
  };

  const handleShare = (platform) => {
    if (platform === 'copy') {
      navigator.clipboard.writeText(currentUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    } else if (platform === 'native' && navigator.share) {
      navigator.share({
        title: product.name,
        text: shareText,
        url: currentUrl,
      });
    } else {
      window.open(shareLinks[platform], '_blank', 'width=600,height=400');
    }
  };

  const toggleShareOptions = () => {
    setShowShareOptions(!showShareOptions);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-purple-400/20 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">Share This Product</h3>
        <button
          onClick={toggleShareOptions}
          className="bg-white/10 hover:bg-white/20 border border-purple-400/30 text-white p-2 rounded-lg transition-all duration-200"
        >
          <Share2 size={20} />
        </button>
      </div>

      <p className="text-purple-200 mb-6">Love this fragrance? Share it with your friends and family!</p>

      {/* Share Options */}
      <div className={`transition-all duration-300 overflow-hidden ${
        showShareOptions ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Facebook */}
          <button
            onClick={() => handleShare('facebook')}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex flex-col items-center space-y-2"
          >
            <Facebook size={24} />
            <span className="text-sm font-medium">Facebook</span>
          </button>

          {/* Twitter */}
          <button
            onClick={() => handleShare('twitter')}
            className="bg-sky-500 hover:bg-sky-600 text-white p-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex flex-col items-center space-y-2"
          >
            <Twitter size={24} />
            <span className="text-sm font-medium">Twitter</span>
          </button>

          {/* WhatsApp */}
          <button
            onClick={() => handleShare('whatsapp')}
            className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex flex-col items-center space-y-2"
          >
            <MessageCircle size={24} />
            <span className="text-sm font-medium">WhatsApp</span>
          </button>

          {/* Email */}
          <button
            onClick={() => handleShare('email')}
            className="bg-gray-600 hover:bg-gray-700 text-white p-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex flex-col items-center space-y-2"
          >
            <Mail size={24} />
            <span className="text-sm font-medium">Email</span>
          </button>
        </div>

        {/* Copy Link */}
        <div className="bg-white/5 border border-purple-400/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1">
              <label className="text-purple-200 text-sm font-medium block mb-2">Share Link</label>
              <input
                type="text"
                value={currentUrl}
                readOnly
                className="w-full bg-white/10 border border-purple-400/30 text-white px-3 py-2 rounded-lg text-sm focus:outline-none"
              />
            </div>
            <button
              onClick={() => handleShare('copy')}
              className={`flex-shrink-0 p-2 rounded-lg border transition-all duration-200 ${
                copied
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'bg-white/10 border-purple-400/30 text-white hover:bg-white/20'
              }`}
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>
          {copied && (
            <p className="text-green-400 text-sm mt-2">Link copied to clipboard!</p>
          )}
        </div>

        {/* Native Share (if supported) */}
        {navigator.share && (
          <button
            onClick={() => handleShare('native')}
            className="w-full mt-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            Share via Device
          </button>
        )}
      </div>

      {/* Social Media Follow Section */}
      <div className="mt-8 pt-6 border-t border-purple-400/20">
        <h4 className="text-white font-semibold mb-4">Follow Us</h4>
        <div className="flex space-x-4">
          <a 
            href="#" 
            className="bg-white/10 hover:bg-white/20 border border-purple-400/30 text-white p-2 rounded-lg transition-all duration-200"
          >
            <Facebook size={20} />
          </a>
          <a 
            href="#" 
            className="bg-white/10 hover:bg-white/20 border border-purple-400/30 text-white p-2 rounded-lg transition-all duration-200"
          >
            <Twitter size={20} />
          </a>
          <a 
            href="#" 
            className="bg-white/10 hover:bg-white/20 border border-purple-400/30 text-white p-2 rounded-lg transition-all duration-200"
          >
            <Instagram size={20} />
          </a>
        </div>
        <p className="text-purple-200 text-sm mt-3">Stay updated with our latest fragrances and exclusive offers!</p>
      </div>

      {/* Referral Program */}
      <div className="mt-6 bg-gradient-to-r from-purple-500/20 to-gold-500/20 border border-purple-400/30 rounded-xl p-4">
        <h4 className="text-white font-semibold mb-2">Earn Rewards</h4>
        <p className="text-purple-200 text-sm mb-3">
          Share with friends and earn 10% off your next purchase when they buy!
        </p>
        <button className="bg-gold-500 hover:bg-gold-600 text-black font-medium px-4 py-2 rounded-lg text-sm transition-all duration-200">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default SocialShare;