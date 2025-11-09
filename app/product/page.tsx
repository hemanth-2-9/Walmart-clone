import fetchProduct from "@/lib/fetchProduct";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { notFound } from "next/navigation";
import { Badge } from "lucide-react";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import AddToCart from "@/components/AddToCart";

type Props = {
  searchParams: {
    url: string;
  };
};

async function ProductPage({ searchParams: { url } }: Props) {
  if (!url) return <div>No product URL provided</div>;
  const product = await fetchProduct(url);
  console.log(product);

  if (!product) {
    return notFound();
  }
  const images =
    product.general?.images ?? [product.general?.main_image].filter(Boolean);

  if (!images || images.length === 0) {
    return <div>go back</div>;
  }
  //console.log("Description to render:", product.descriptions, typeof product.descriptions);
  return (
    <div className="p-4 lg:p-10 flex flex-col lg:flex-row w-full">
      <div className="hidden lg:inline space-y-4">
        {images.map((image, i) => (
          <Image
            key={image}
            src={image}
            alt={`${product.general.title} ${i}`}
            width={90}
            height={90}
            className="border rounded-sm"
          />
        ))}
      </div>
      <Carousel
        opts={{ loop: true }}
        className="w-3/5 mb-10 lg:mb-0 lg:w-full self-start flex items-center max-w-xl mx-auto lg:mx-20"
      >
        <CarouselContent>
          {images.map((image, i) => (
            <CarouselItem key={i}>
              <div className="p-1">
                <div className="flex aspect-square items-center justify-center p-2 relative">
                  <Image
                    key={image}
                    src={image}
                    alt={`${product.general.title} ${i}`}
                    width={400}
                    height={400}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <div className="flex-1 border rounded-md w-full p-5 space-y-5">
        <h1 className="text-3xl font-bold">{product.general.title}</h1>
        <div className="space-x-2">
          {product.breadcrumbs.map((breadcrumb, i) => (
            <Badge
              key={`${breadcrumb.category_name}-${i}`}
              className="inline-block"
            >
              {breadcrumb.category_name}
            </Badge>
          ))}
        </div>

        <div
          dangerouslySetInnerHTML={{
            __html: product.general.description ?? "",
          }}
          className="py-5"
        ></div>
        <div>
          {product.rating && (
            <p className="text-yellow-500 text-sm">
              {product.rating.rating}{" "}
              <span className="text-gray-400 ml-2">
                ({product.rating.count})
              </span>
            </p>
          )}
          <p className="text-2xl font-bold mt-2">
          {product.price.currency} {product.price.price}
          </p>
        </div>


        {/* Add to cart */}
        <AddToCart product={product} />


        <hr/>

        <h3 className="font-bold text-xl pt-10">Specifications</h3>

        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="">Specifications</TableHead>
                    <TableHead>Value</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {product.specifications.map((spec)=>(
                    <TableRow key={spec.key} >
                        <TableCell className="font-medium">{spec.key}</TableCell>
                        <TableCell>{spec.value}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>

      </div>
    </div>
  );
}

export default ProductPage;
