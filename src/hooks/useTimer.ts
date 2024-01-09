"use client";
import { useState, useEffect } from "react";

type TDateType = "days" | "hours" | "minutes" | "seconds";

export function useTimer(
    time: number,
    type: TDateType = "minutes",
    targetDate: Date
) {
    const [day, setDay] = useState<number>(0);
    const [hours, setHours] = useState<number>(0);
    const [minutes, setMinutes] = useState<number>(0);
    const [seconds, setSeconds] = useState<number>(0);
    const [isOver, setIsOver] = useState<boolean>(false);
    const [isStop, setIsStop] = useState<boolean>(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            let target = 0;

            if (type === "days") target = time * 24 * 60 * 60 * 1000;
            if (type === "hours") target = time * 60 * 60 * 1000;
            if (type === "minutes") target = time * 60 * 1000;
            if (type === "seconds") target = time * 1000;
            if (isStop) target = 0;

            let difference = targetDate.getTime() + target - now.getTime();

            if (difference <= 0) return;

            const d = Math.floor(difference / (1000 * 60 * 60 * 24));
            setDay(d);

            const h = Math.floor(
                (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
            );
            setHours(h);

            const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            setMinutes(m);

            const s = Math.floor((difference % (1000 * 60)) / 1000);
            setSeconds(s);

            if (d === 0 && h === 0 && m === 0 && s === 0) setIsOver(true);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    function stopTimer() {
        setIsStop(true);
    }

    function parse(time: number) {
        if (time > 9) return time;
        else return `0${time}`;
    }

    return { day, hours, minutes, seconds, timeOver: isOver, parse, stopTimer };
}
