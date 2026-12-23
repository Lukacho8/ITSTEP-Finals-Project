const API_KEY = "62f440ef-62ee-4926-a660-d4bb0e1b2df8";
const API_URL = "https://shopapi.stepacademy.ge/api/products?Take=25";

export async function getProducts() {
  const data = await fetch(API_URL, {
    headers: { "X-STEP-KEY": API_KEY },
  }).then((resp) => resp.json());

  console.log(data);
  return data.data.items;
}
