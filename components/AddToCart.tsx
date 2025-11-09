"use client";

import { useCartStore } from "@/store";
import { Product } from "@/typings/productTypings";
import { Button } from "./ui/button";
import RemoveFromCart from "./RemoveFromCart";

type AddToCartProps = {
  product: Product;
};

function AddToCart({ product }: AddToCartProps) {
    console.log('AddToCart rendered');
    const cart = useCartStore((state) => state.cart);
    const addToCart = useCartStore((state) => state.addToCart);
    

  const howManyInCart = cart.filter(
    (item) => item?.meta?.sku === product.meta.sku
  ).length;

  console.log("How Many in cart: ", howManyInCart);

  const handleAdd = () => {
    console.log("Adding to cart", product);
    addToCart(product);
  };

  if (howManyInCart > 0) {
    return (
      <div className="flex space-x-5 items-center">
        <RemoveFromCart product={product} />
        <p>-</p>
        <span>{howManyInCart}</span>
        <Button
          className="bg-[#0171DC] hover:bg-walmart/50"
          onClick={handleAdd}
        >
          +
        </Button>
      </div>
    );
  }

  return (<div>
    <button onClick={handleAdd}>Add to Cart</button>
  </div>);
}

export default AddToCart;
