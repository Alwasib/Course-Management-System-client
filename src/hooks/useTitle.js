import { useEffect } from "react";

const useTitle = (title) => {
    useEffect(() => {
        document.title = `${title} | Course App`;
    }, [title]);
};

export default useTitle;
