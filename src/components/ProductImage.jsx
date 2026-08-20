import React, { useState } from 'react';
import { ProductSVG } from './ProductSVG';

export const ProductImage = ({ product, className = "", svgClassName = "" }) => {
  const [hasError, setHasError] = useState(false);

  if (!product || !product.image || hasError) {
    return <ProductSVG id={product?.id} className={svgClassName || className} />;
  }

  return (
    <img 
      src={product.image} 
      alt={product.name} 
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
};
