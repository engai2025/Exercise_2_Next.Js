import Counter from "../components/Counter";

export default function CounterPage() {
  return (
    <main className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">
        Counter 
      </h1>

      <Counter />
    </main>
  );
}