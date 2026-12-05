import { PRODUCTS } from "../../data/products";
import { SectionContainer } from "../common/SectionContainer";
import { ProductCard } from "./ProductCard";

export function ProductsSection() {
  return (
    <SectionContainer
      id="products"
      title="Products I've Built"
      subtitle="From idea to production — building meaningful digital products that solve real-world problems."
    >
      <div className="space-y-8">
        {PRODUCTS.map((product, index) => (
          <ProductCard
            key={product.slug}
            product={product}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </SectionContainer>
  );
}
