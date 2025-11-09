import GridOption from "@/components/GridOption";
import "./globals.css";

export default function Home() {
  return (
    <main className="">
      <div className="grid grid-cols-1 grid-flow-row-dense md:grid-cols-4 gap-6 m-6">
        <GridOption 
          image="https://links.papareact.com/1dy"
          title="Sweet gifts for less"
          className="bg-pink-200 h-full md:h-32"
        />
        <GridOption
          image="https://links.papareact.com/8ko"
          title="Shop Wardrobe"
          className="bg-blue-100 col-span-2 row-span-2"
        />
        <GridOption
          image="https://links.papareact.com/szu"
          title="Shope Home"
          className="bg-pink-200 row-span-2"
        />
        <GridOption
          image="https://links.papareact.com/n7r"
          title="Shop Electronics"
          className="bg-yellow-100 h-64"
        />
        <GridOption
          image="https://links.papareact.com/pj2"
          title="Shop Toys"
          className="bg-green-100 h-64 col-span-2"
        />
        <GridOption
          image="https://links.papareact.com/m8e"
          title="All you need for match day"
          className="bg-red-100 col-span-2 row-span-2"
        />
        <GridOption
          image="https://links.papareact.com/gs1"
          title="Shop Gadgets"
          className="bg-orange-100 h-64"
        />
        <GridOption
          image="https://links.papareact.com/4y0"
          title="Shop Beauty"
          className="bg-blue-100 h-64"
        />
        <GridOption
          image="https://links.papareact.com/sq2"
          title="Shop Sports"
          className="bg-blue-100 h-64"
        />
        <GridOption
          image="https://links.papareact.com/9fh"
          title="Enjoy free shipping"
          className="bg-rose-100 h-64"
        />
        <GridOption
          image="https://links.papareact.com/qx7"
          title="Flash Deals"
          className="bg-orange-200 h-64 col-span-2"
        />
      </div>
    </main>
  );
}
