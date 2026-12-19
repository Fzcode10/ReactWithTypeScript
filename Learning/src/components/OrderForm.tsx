import { useState } from "react"

interface OrderFormProps {
    onSubmit(order: { name: string; cups: number }): void
}

export function OrderForm({ onSubmit }: OrderFormProps) {
    const [name, setName] = useState<string>("Masala");
    const [cups, setCups] = useState<number>(1);
    const [placed, setPlaced] = useState<boolean>(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        onSubmit({name, cups});
        setPlaced(true);
    }

    return (
<>

        <form onSubmit={handleSubmit}>

            <label>Chai Name</label>

            <input 
            type="text" 
            placeholder="Name" 
            value={name} 
            onChange={(e : React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} 
            required 
            className="border rounder-lg px-4 py-2"
            />
            
            <input 
            type="number" 
            placeholder="cups" 
            value={cups} 
            min={1} max={10}
            onChange={(e : React.ChangeEvent<HTMLInputElement>) => setCups(Number(e.target.value))} 
            required 
            className="border rounder-lg px-4 py-2"
            />

            <button type="submit">Placed Order</button>


        </form>

        {placed && 
            <div>
                <label htmlFor="">Order Placed {name} with {cups} of cups.</label>
            </div>
        }
</>
    )
} 