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