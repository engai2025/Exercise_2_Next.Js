async function wait(ms: number) {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
}

export default async function SlowComponent() {
  await wait(3000);

  return (
    <div className="mt-5 border rounded p-4 bg-green-100">
      <h2 className="text-2xl font-bold">
        Loaded after 3 seconds
      </h2>

      <p>
        This component was streamed.
      </p>
    </div>
  );
}