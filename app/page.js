import Link from "next/link";

export default function Home() {
  return (
    <div className="home-container">
      <h1>React State Management Examples</h1>

      <div className="card-container">
        <Link href="/products" className="card">
          Q1 - useReducer (CRUD Products)
        </Link>

        <Link href="/loader-example" className="card">
          Q2 - useContext (Global Loader)
        </Link>

        <Link href="/quotes" className="card">
          Q3 - Redux (Fetch Quotes)
        </Link>
      </div>
    </div>
  );
}
