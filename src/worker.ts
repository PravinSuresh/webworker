const isPrime = (num: number) => {
    if (num < 2) return false;
    for(let i =2; i<Math.sqrt(num); i++){
        if(num%i===0) {
            return false;
        } else {
            return true;
        }
    }
}

self.onmessage = (event: MessageEvent<number>) => {
    const limit = event.data;
    const primes:number[] = [];

    for (let i = 2; i <= limit; i++) {
        if (isPrime(i)) primes.push(i);
    }

    // Send result back to main thread
    postMessage(primes);
}

export {};