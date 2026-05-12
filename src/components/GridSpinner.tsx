import { useEffect, useState } from "react";

const FRAMES: number[][] = [
    [0, 1, 0, 0, 0, 1, 1, 1, 1],
    [1, 0, 1, 0, 1, 1, 0, 1, 0],
    [0, 0, 1, 1, 0, 1, 0, 1, 1],
    [1, 0, 0, 0, 1, 1, 1, 1, 0],
];

interface GridSpinnerProps {
    size?: number;
    gap?: number;
    speed?: number;
    color?: string;
}

export const GridSpinner = ({
    size = 72,
    gap = 0,
    speed = 200,
    color = "#000000",
}: GridSpinnerProps) => {
    const [frame, setFrame] = useState<number>(0);

    useEffect(() => {
        const id = setInterval(() => {
            setFrame((f) => (f + 1) % FRAMES.length);
        }, speed);
        return () => clearInterval(id);
    }, [speed]);

    const cellSize = (size - gap * 2) / 3;

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(3, ${cellSize}px)`,
                gridTemplateRows: `repeat(3, ${cellSize}px)`,
                gap,
                width: size,
                height: size,
            }}
        >
            {FRAMES[frame].map((on, i) => (
                <div
                    key={i}
                    style={{
                        background: on ? color : "transparent",
                        width: cellSize,
                        height: cellSize,
                        transition: "background 60ms",
                    }}
                />
            ))}
        </div>
    );
};