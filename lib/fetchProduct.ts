import { ProductContent } from "@/typings/productTypings";

async function fetchProduct(url: string) {
  const username = process.env.OXYLABS_USERNAME;
  const password = process.env.OXYLABS_PASSWORD;

  const newUrl = new URL(`https://www.walmart.com${url}`);

  console.log("Fetching data from:", newUrl.toString());

  const body = {
    source: "universal_ecommerce",
    url: newUrl.toString(),
    geo_location: "United States",
    parse: true,
  };
  try {
    const response = await fetch("https://realtime.oxylabs.io/v1/queries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return undefined;
    }

    const productContent: ProductContent = data.results[0];
    return productContent.content;
  } catch (error) {
    console.error("Fetch product failed", error);
    return undefined;
  }
}

export default fetchProduct;
