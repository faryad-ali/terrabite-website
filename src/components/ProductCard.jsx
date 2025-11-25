import React from 'react';

const ProductCard = ({ title, price, image, description, tags }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      {/* Product Image Area */}
      <div className="h-48 overflow-hidden bg-gray-100 relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        {/* Price Badge */}
        <div className="absolute top-2 right-2 bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
          {price}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        
        {/* Nutritional Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <span key={index} className="text-xs font-semibold bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {description}
        </p>

        {/* Action Button */}
        <button className="w-full bg-green-700 hover:bg-green-800 text-white font-medium py-2 rounded transition colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;