import React from "react";
import FormSelect from "@/components/Base/Form/FormSelect";

type PerPageSelectorProps = {
    value : number;
    onChange : (value: number) => void;
    options : number[];
}

function PerPageSelector({value, onChange, options} : PerPageSelectorProps) {
    const handlePageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(parseInt(e.target.value));
    }
    return (
        <FormSelect formSelectSize="sm" onChange={handlePageChange} value={value}>
            {options.map((option, index) => (<option key={index} value={option}>{option}</option>))}
        </FormSelect>
    );
}
export default PerPageSelector;