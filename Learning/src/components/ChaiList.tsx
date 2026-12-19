import type { Chai } from "../types";
import { ChaiCard } from "./ChaiCard";

interface ChaiListProps {
    items: Chai[]
}

export function ChaiList({ items }: ChaiListProps) {
    return (

        <div>
            <div>Chai List</div>
            <div>
                {items.map((chai) => (
                    <ChaiCard
                        key={chai.id}
                        name={chai.name}
                        price={chai.price}
                        isSpecial={chai.price > 20}
                    />
                ))}
            </div>
        </div>
    )
}