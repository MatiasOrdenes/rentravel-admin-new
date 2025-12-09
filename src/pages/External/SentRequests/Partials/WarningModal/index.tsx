import {Dialog} from "@/components/Base/Headless";
import Lucide from "@/components/Lucide";
import Button from "@/components/Base/Button";

type WarningModalProps = {
    show: any;
    setShow: (newState : boolean) => void;
};

function WarningModal( {show, setShow} : WarningModalProps ) {

    return (
        <Dialog
            open={show}
            onClose={() => setShow(false)}
        >
            <Dialog.Panel className="text-center">
                <div className="p-5 ">
                    <Lucide
                        icon="CircleX"
                        className="w-16 h-16 mx-auto mt-3 text-warning"
                    />
                    <div className="mt-5 text-3xl">Oops...</div>
                    <div className="mt-2 text-slate-500">
                        Algo salió mal.
                    </div>
                </div>

                <div className="px-5 pb-8 item-right">
                    <Button
                        type="button"
                        variant="primary"
                        onClick={() => setShow(false)}
                        className="w-24"
                    >
                        Ok
                    </Button>
                </div>

                <div className="p-5 text-center border-t border-slate-200/60 dark:border-darkmode-400">
                    <a href="#" className="text-primary">
                        Why do I have this issue?
                    </a>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}


export default WarningModal;