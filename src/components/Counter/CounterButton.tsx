import { ReactNode } from "react";

type CounterButtonProps = {
    children: ReactNode;
    changeValue: () => void;
};

export const CounterButton: React.FC<CounterButtonProps> = ({
    children,
    changeValue,
}) => {
    return (
        <button onClick={changeValue} className="bg-lime-400 rounded-full px-3">
            {children}
        </button>
    );
};
