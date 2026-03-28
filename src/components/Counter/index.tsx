"use client";

import { useState } from "react";
import { CounterButton } from "./CounterButton";
import Link from "next/link";

export const Counter: React.FC = () => {
    const [number, setNumber] = useState(0);

    const numberDecrement = () => {
        setNumber((prevNumber) => prevNumber - 1);
    };

    const numberIncrement = () => {
        setNumber((prevNumber) => prevNumber + 1);
    };

    console.log(number);

    return (
        <div className="text-4xl mx-10">
            <CounterButton changeValue={numberDecrement}>-</CounterButton>
            {number}
            <CounterButton changeValue={numberIncrement}>+</CounterButton>

            <Link href={"/"} className="bg-red-500 text-blue-500">
                Link to main page
            </Link>
        </div>
    );
};
