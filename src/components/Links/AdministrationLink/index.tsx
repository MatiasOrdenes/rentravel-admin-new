import Lucide from "@/components/Base/Lucide";
import {Link} from "react-router-dom";

type Props = {
    name : string,
    route : string,
    enabled : boolean
}
function EnabledLink ({name, route} : {name:string, route:string}) {
    return (
        <Link to={route} className="p-2 intro-y box flex flex-row hover:bg-primary hover:text-white transition duration-300 hover:bolder">
            <div className="basis-2/12 grid grid-cols-2 gap-0 place-content-center ">
                <Lucide icon={"Pencil"} className={'size-4 place-self-end'}/>
                <Lucide icon={"BookOpen"} className={'size-4 place-self-start'}/>
                <Lucide icon={"Trash2"} className={'size-4 place-self-end'}/>
                <Lucide icon={"RotateCcw"} className={'size-4 place-self-start'}/>
            </div>
            <div className="basis-10/12 text-right py-3 pr-5 ">{ name }</div>
        </Link>
    )
}

function DisabledLink({name} : {name:string}) {
    return (
        <div  className="p-2 intro-y box flex flex-row bg-secondary text-slate-500 cursor-not-allowed">
            <div className="basis-2/12 grid grid-cols-2 gap-0 place-content-center ">
                <Lucide icon={"Pencil"} className={'size-4 place-self-end'}/>
                <Lucide icon={"BookOpen"} className={'size-4 place-self-start'}/>
                <Lucide icon={"Trash2"} className={'size-4 place-self-end'}/>
                <Lucide icon={"RotateCcw"} className={'size-4 place-self-start'}/>
            </div>
            <div className="basis-10/12 text-right py-3 pr-5 ">{ name }</div>
        </div>
    )
}
function  Main({name, route, enabled} : Props){

    return (
        <>
            { enabled
                ? <EnabledLink name={name} route={route} />
                : <DisabledLink name={name} />
            }
        </>
    )
}

export default Main