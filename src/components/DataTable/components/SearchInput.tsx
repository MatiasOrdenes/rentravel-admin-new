import Lucide from "@/components/Base/Lucide";
import FormInput from "../../Base/Form/FormInput";
import React,{useState, useEffect} from "react";
import placeholder from "lodash/fp/placeholder";

type SearchInputProps = {
    value? : string;
    onChange? : (search: string) => void;
    placeholder : string
}

function SearchInput ({value='', onChange, placeholder} : SearchInputProps) {
    const [localValue, setLocalValue] = useState(value);
    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    useEffect(() => {
        const handler = setTimeout(() => {
            if (onChange && localValue !== value) {
                onChange(localValue);
            }
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [localValue, onChange, value]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocalValue(e.target.value);
    };

    return (
        <>
            <Lucide
                icon="Search"
                className="absolute inset-y-0 left-0 z-10 w-4 h-4 my-auto ml-3 stroke-[1.3] text-slate-500"
            />
            <FormInput
                type="text"
                placeholder={placeholder}
                value={localValue}
                onChange={handleInputChange}
                formInputSize={"sm"}
                className="pl-9 sm:w-64 rounded-[0.5rem]"
            />
        </>
    );
}

export default SearchInput;