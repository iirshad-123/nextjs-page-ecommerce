import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ProductService } from "../../services/product-services";
import AddToCartButton from "@/components/addtocart/AddToCartButton";


function ProductDetails() {
  const router = useRouter();
  const { productId } = router.query;

  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    async function getProduct() {
      const data = await ProductService.getProductById (Number(productId));
      setProduct(data);
    }

    getProduct();
  }, [router.isReady, productId]);

  if (!product) {
    return <p>Loading product...</p>;
  }

  return (
    <div className="prod-details">
      <div className="image-div">
        <img src={product.images[0]} width={89} alt={product.title} />
      </div>

      <div className="prod-title">
        <h3>{product.title}</h3>
      </div>

      <div className="prod-description">
        <h6>{product.description}</h6>
      </div>

      <h4>{product.category}</h4>
      <h4>${product.price.toFixed(2)}</h4>

      <AddToCartButton product={product} />
    </div>
  );
}

export default ProductDetails;