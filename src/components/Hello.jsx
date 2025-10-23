import { useEffect } from "react";

function Hello() {
    useEffect(() => {
        return () => {
            alert("The component is being unmounted.");
        };
    }, []);
    return <h1>Hello, World!</h1>;
}

export default Hello;