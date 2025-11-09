'use client'

import { useCartStore } from "@/store"
import { Product } from "@/typings/productTypings"
import { Button } from "./ui/button"

function RemoveFromCart({product}:{product:Product}) {
    const removeFromCar = useCartStore((state)=>state.removeFromCart)

    const handleRemove = ()=>{
        console.log("removing from cart", product.meta.sku)
        removeFromCar(product)
    }
  return (
    <Button className="bg-[#0171DC] hover:bg-[#0171DC]/50" onClick={handleRemove} >-</Button>
  )
}

export default RemoveFromCart