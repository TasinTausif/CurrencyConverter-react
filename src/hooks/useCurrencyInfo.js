import { useEffect, useState } from "react";

export default function useCurrencyInfo(currency){
    const [value, setValue] = useEffect({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
        .then(res => res.json())
        .then(data => setValue(data[currency]))
    }, [currency])

    return value;
}