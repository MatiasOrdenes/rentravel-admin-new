import SimpleBar from "simplebar";
import {createRef, useEffect} from "react";


type NiceScrollProps = {
    children: React.ReactNode;
    updateTracker : boolean,
    className?: string;

}

function NiceScroll({children, updateTracker, className} : NiceScrollProps) {

    const scrollableRef = createRef<HTMLDivElement>();
    useEffect(() => {
        if (scrollableRef.current) {
            new SimpleBar(scrollableRef.current);
        }
    }, [updateTracker]);

    return (
        <div ref={scrollableRef} className={className}>
            {children}
        </div>

    );
}

export default NiceScroll;