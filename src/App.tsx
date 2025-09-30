import React, { useState } from "react";
import PrimeWorker from "./worker?worker";

const App: React.FC = () => {
	const [result, setResult] = useState<number[]>([]);
	const [loading, setLoading] = useState(false);

	const startWorker = () => {
		setLoading(true);

		// Create a worker instance
		const worker = new PrimeWorker();

		worker.onmessage = (event: MessageEvent<number[]>) => {
			setResult(event.data);
			setLoading(false);
			console.log("workers on message called");
			worker.terminate(); // stop worker when done
		};

		worker.postMessage(20); // compute primes up to 20,000
	};

	return (
		<div style={{ padding: "20px" }}>
			<h2>Web Worker Demo (Vite + React + TS)</h2>
			<button
				onClick={startWorker}
				disabled={loading}>
				{loading ? "Calculating..." : "Find Primes"}
			</button>

			{result.length > 0 && (
				<div>
					<h4>First few primes:</h4>
					<p>{result.slice(0, 20).join(", ")} ...</p>
					<small>Total found: {result.length}</small>
				</div>
			)}
		</div>
	);
};

export default App;
