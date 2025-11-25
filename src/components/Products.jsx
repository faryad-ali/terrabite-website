import React from 'react';
import ProductCard from './ProductCard';

const Products = () => {
  // Data from Project Proposal [Source: 21, 67, 14]
  const productList = [
    {
      id: 1,
      title: "Crunchy Apple Chips",
      price: "$3.50", // [Source: 67] // NEW: Points to public/images/apple-chips.jpg
      image: "/images/1-apple.jpg",
      description: "Sweet, tart, and purely apple. Sourced from local orchards and slowly dried to preserve Vitamin C.",
      tags: ["High Fiber", "Vitamin C", "No Added Sugar"]
    },
    {
      id: 2,
      title: "Zesty Mango Slices",
      price: "$3.50",
      image: "/images/2-mango.jpg",
      description: "Tropical sunshine in a bag. Chewy, sweet, and rich in Vitamin A. The perfect energy booster.",
      tags: ["Vitamin A", "Energy Boost", "Chewy"]
    },
    {
      id: 3,
      title: "Banana Chips",
      price: "$3.50",
      image: "/images/3-banana.jpg",
      description: "Not fried, just dried. Creamy banana flavor with a satisfying crunch. Great for potassium.",
      tags: ["Potassium", "Crunchy", "Kid Favorite"]
    },
    {
      id: 4,
      title: "Strawberry Slices",
      price: "$4.00", // Premium fruit often costs slightly more
      image: "/images/4-strawberry.jpg",
      description: "Intensely sweet and aromatic. Like candy, but 100% natural fruit. Packed with antioxidants.",
      tags: ["Antioxidants", "Superfood", "Sweet"]
    },
    {
        id: 5,
        title: "Tropical Mix",
        price: "$4.00",
        image: "/images/5-mix.jpg",
        description: "A vacation in every bite. A blend of mango, pineapple, and banana for the ultimate snack.",
        tags: ["Mixed Flavor", "Exotic", "Fiber Rich"]
    },
    {
        id: 6,
        title: "Berry Medley",
        price: "$4.00",
        image: "/images/6-berry.jpg",
        description: "A powerful mix of strawberries, blueberries, and raspberries. Tart, sweet, and healthy.",
        tags: ["Berry Blast", "Immunity", "Tart"]
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Harvest</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-picked from local farms and gently dehydrated. 
            Choose from our single-ingredient packs or our signature mixes.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {productList.map((product) => (
            <ProductCard 
              key={product.id}
              title={product.title}
              price={product.price}
              image={product.image}
              description={product.description}
              tags={product.tags}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;