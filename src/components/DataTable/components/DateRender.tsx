import React from "react";
import {formatDate} from "@/utils/helper";

type DateRenderProps = {
    value : string;
    format? :string;
}

export const DateRender : React.FC<DateRenderProps> = ({
    value,
    format="YYYY-MM-DD",
}) => {
    return (
        <div className={"font-light"}>
            {formatDate(value,format)}
        </div>
    );
}