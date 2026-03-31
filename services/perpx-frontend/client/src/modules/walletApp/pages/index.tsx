import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div>
      <h1>Monitor</h1>

      <button onClick={() => setLocation("/wallet/monitor")}>
        モニターを開く
      </button>
    </div>
  );
}