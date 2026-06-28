export default function SSRPage() {
  const time = new Date().toLocaleTimeString();

  return (
    <main className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold">
        SSR 
      </h1>

      <p className="mt-5 text-xl">
        Current Time:
      </p>

      <h2 className="text-4xl font-bold text-blue-600">
        {time}
      </h2>
    </main>
  );
}