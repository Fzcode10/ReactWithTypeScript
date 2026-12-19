import { useState } from "react";

export function Counter() {
    const [count, setCounter] = useState<number>(0);
    return (
        <div>
            <p>Cups ordered {count}</p>
            <button
                onClick={() => setCounter((c) => c + 1)}
            >Order one more</button>
        </div>
    )
}