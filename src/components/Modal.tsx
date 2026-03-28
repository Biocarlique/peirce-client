import { ReactNode } from "react";
import { Observations } from "./Observations";

// ЗАДАНИЕ: Сделать мультистеп модалку (подумать, что нужно передать, чтобы хэндлить переключающую кнопку)

type ModalProps = {
    children: ReactNode;
    isModalOpen: boolean;
    setIsModalOpen: (isOpen: boolean) => void;
};

export const Modal: React.FC<ModalProps> = ({
    children,
    isModalOpen,
    setIsModalOpen,
}) => {
    return (
        <div
            className={`absolute bg-black/60 w-full h-full z-10 justify-center items-center ${isModalOpen ? `flex` : `hidden`}`}
        >
            <div className="bg-white h-200 w-2/3 rounded-3xl">
                {children}
                <button
                    onClick={() => setIsModalOpen(false)}
                    className="bg-amber-600"
                >
                    Close
                </button>
            </div>
        </div>
    );
};
