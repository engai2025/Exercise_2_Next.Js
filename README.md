  ﻿ 
## Next.js Exercise 2
 
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/Exercise_2_Next.Js)
  
  ***
  ## Code
  ## About/ page.tsx 
  ***
  ```typeScript
 
  
 export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto mt-10">
      <h1 className="text-4xl font-bold">
        About Us
      </h1>

      <p className="mt-6">
        Welcome to our Next.js 15 application.

        This is static about page. 
      </p>
    </main>
  );
}


  ```
  ***
 
## Component/counter.tsx
  ***
  ```typeScript

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-4">
      <h2 className="text-xl">
        Count: {count}
      </h2>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Increment
      </button>
    </div>
  );
}

```
***

  ## Product/page.tsx 
  ***
  ```typeScript
  
type Product = {
  id: number;
  title: string;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();

  return data.products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <ul className="space-y-3">
        {products.slice(0, 5).map((product) => (
          <li
            key={product.id}
            className="border rounded-lg p-4"
          >
            {product.title}
          </li>
        ))}
      </ul>
    </main>
  );
}

```
  ***

  ***

  ## Streaming/page.tsx  
  ***
  ```typeScript

 import { Suspense } from "react";
import SlowComponent from "./SlowComponent";

export default function StreamingPage() {
  return (
    <main className="max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold">
        Streaming Example
      </h1>

      <Suspense
        fallback={
          <p className="text-blue-600 mt-5">
            Loading...
          </p>
        }
      >
        <SlowComponent />
      </Suspense>
    </main>
  );
}

  ```
  ***

## Output 1
  
  ***
 
  ![Output The Code](/app/aboutImage.png)

 

 
 
   
 
  ***


  ## Output 2
  
  ***
 
  ![Output The Code](/app/counterImage.png)

 

 
 
   
 
  ***


  ## Output 3
  
  ***
 
  ![Output The Code](/app/streemBefore.png)

 

 
 
   
 
  ***



  ## Output 4
  
  ***
 
  ![Output The Code](/app/streemAfter.png)

 

 
 
   
 
  ***




  
  ***
  
  ## Programming Language Used
  
  ***
  
  | Programming Language | Framework | Database |
  |:--------------------|:----------|:---------|
  |  Next.Js |         Express  |       0 |
  
  ***
  
  ## Task
  
  - [x] Done
  
  





 