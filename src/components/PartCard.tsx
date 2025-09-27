'use client';

import { ElevatorPart } from '../../supabaseClient';

interface PartCardProps {
  part: ElevatorPart;
}

const getSourceColor = (source: string): string => {
  switch (source.toLowerCase()) {
    case 'alibaba':
      return 'bg-orange-500';
    case 'aliexpress':
      return 'bg-red-500';
    case 'ebay':
      return 'bg-blue-500';
    case 'amazon':
      return 'bg-yellow-500';
    default:
      return 'bg-gray-500';
  }
};

const getOEMBadgeColor = (isOEM: boolean, isBranded: boolean): string => {
  if (isOEM) return 'bg-green-500';
  if (isBranded) return 'bg-blue-500';
  return 'bg-gray-500';
};

const getOEMBadgeText = (isOEM: boolean, isBranded: boolean): string => {
  if (isOEM) return 'OEM';
  if (isBranded) return 'BRANDED';
  return 'COMPATIBLE';
};

export default function PartCard({ part }: PartCardProps) {
  const isOEM = part.specifications?.isOEM || false;
  const isBranded = part.specifications?.isBranded || false;
  const oemManufacturer = part.specifications?.oemManufacturer;
  const oemPartNumber = part.specifications?.oemPartNumber;
  const compatibleWith = part.specifications?.compatibleWith;
  const oemPrice = part.specifications?.oemPrice;

  return (
    <div className="card-hover bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg">
      {/* Header with Badges */}
      <div className="flex justify-between items-center p-4 bg-gray-800 border-b border-gray-700">
        {/* OEM/Branded Badge */}
        <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${getOEMBadgeColor(isOEM, isBranded)} shadow-sm`}>
          {getOEMBadgeText(isOEM, isBranded)}
        </span>
        
        {/* Source Badge */}
        <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${getSourceColor(part.source)} shadow-sm`}>
          {part.source}
        </span>
      </div>
      
      {/* Content Section */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-semibold text-white mb-4 line-clamp-2 leading-tight">
          {part.title}
        </h3>
        
        {/* Price in Orange */}
        <div className="text-3xl font-bold text-orange-custom mb-4">
          {part.price}
        </div>
        
        {/* OEM Price Comparison */}
        {oemPrice && isBranded && (
          <div className="mb-4 p-3 bg-gray-800 rounded-lg border border-gray-700">
            <div className="text-sm text-gray-400 mb-1">Price Comparison:</div>
            <div className="flex justify-between items-center">
              <span className="text-green-400 font-semibold">OEM: {oemPrice}</span>
              <span className="text-orange-custom font-semibold">Branded: {part.price}</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Save ${(parseFloat(part.price.replace('$', '')) - parseFloat(oemPrice.replace('$', ''))).toFixed(2)} with OEM
            </div>
          </div>
        )}
        
        {/* Brand and Part Number */}
        <div className="flex items-center justify-between mb-4 text-sm">
          {part.brand && (
            <span className="text-gray-400">
              Brand: <span className="font-semibold text-white">{part.brand}</span>
            </span>
          )}
          {part.part_number && (
            <span className="text-gray-400 font-mono bg-gray-800 px-2 py-1 rounded">
              {part.part_number}
            </span>
          )}
        </div>
        
        {/* OEM Information */}
        {oemManufacturer && (
          <div className="mb-4 p-3 bg-gray-800 rounded-lg border border-gray-700">
            <div className="text-sm text-gray-400 mb-1">Manufacturer Info:</div>
            <div className="text-white text-sm">
              <div><span className="text-gray-400">OEM:</span> {oemManufacturer}</div>
              {oemPartNumber && (
                <div><span className="text-gray-400">OEM Part #:</span> {oemPartNumber}</div>
              )}
            </div>
          </div>
        )}
        
        {/* Compatibility */}
        {compatibleWith && compatibleWith.length > 0 && (
          <div className="mb-4 p-3 bg-gray-800 rounded-lg border border-gray-700">
            <div className="text-sm text-gray-400 mb-1">Compatible With:</div>
            <div className="flex flex-wrap gap-1">
              {compatibleWith.slice(0, 3).map((compatible: string, index: number) => (
                <span key={index} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                  {compatible}
                </span>
              ))}
              {compatibleWith.length > 3 && (
                <span className="text-xs text-gray-500">+{compatibleWith.length - 3} more</span>
              )}
            </div>
          </div>
        )}
        
        {/* Description */}
        {part.description && (
          <div className="mb-6">
            <p className="text-gray-400 line-clamp-3 leading-relaxed">
              {part.description}
            </p>
          </div>
        )}
        
        {/* Multi-Currency Pricing */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-gray-800 p-3 rounded-lg text-center border border-gray-700">
            <div className="font-semibold text-white text-sm">{part.price}</div>
            <div className="text-xs text-gray-400">USD</div>
          </div>
          {part.price_myr && (
            <div className="bg-gray-800 p-3 rounded-lg text-center border border-gray-700">
              <div className="font-semibold text-white text-sm">{part.price_myr}</div>
              <div className="text-xs text-gray-400">MYR</div>
            </div>
          )}
          {part.price_sgd && (
            <div className="bg-gray-800 p-3 rounded-lg text-center border border-gray-700">
              <div className="font-semibold text-white text-sm">{part.price_sgd}</div>
              <div className="text-xs text-gray-400">SGD</div>
            </div>
          )}
        </div>

        {/* Marketplace Comparisons */}
        {part.comparisons && part.comparisons.length > 0 && (
          <div className="mb-6 p-3 bg-gray-800 rounded-lg border border-gray-700">
            <div className="text-sm text-gray-400 mb-2">Price comparisons:</div>
            <div className="flex flex-col gap-2">
              {part.comparisons.slice(0,3).map((cmp, idx) => (
                <a
                  key={idx}
                  href={cmp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-sm text-gray-300 hover:text-white"
                >
                  <span className="font-medium">{cmp.source}</span>
                  <span className="text-orange-custom font-semibold">{cmp.price}</span>
                </a>
              ))}
            </div>
          </div>
        )}
        
        {/* View Details Button */}
        <div className="flex gap-3">
          <a
            href={part.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-orange-custom text-black text-center py-3 px-6 rounded-lg font-semibold hover:bg-orange-custom/90 transition-colors duration-200"
          >
            View Details
          </a>
        </div>
      </div>
    </div>
  );
} 