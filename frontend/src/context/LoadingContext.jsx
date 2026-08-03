import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { setLoadingHandler } from "../services/loadingService";

const LoadingContext = createContext();

export function LoadingProvider({ children }) {

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        setLoadingHandler(setLoading);

    }, []);

    return (

        <LoadingContext.Provider
            value={{
                loading,
                setLoading
            }}
        >

            {children}

        </LoadingContext.Provider>

    );

}

export function useLoading() {

    return useContext(LoadingContext);

}