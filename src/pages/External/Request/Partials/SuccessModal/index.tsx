import {Dialog} from "@/components/Base/Headless";
import Lucide from "@/components/Lucide";
import Button from "@/components/Base/Button";

type SuccessModalProps = {
    show: any;
    setShow: (newState : boolean) => void;
};

function SuccessModal( {show, setShow} : SuccessModalProps ) {

    return (
        <Dialog
            open={show}
            onClose={() => setShow(false)}
        >
            <Dialog.Panel>
                <div className="p-5 text-center">
                    <Lucide
                        icon="CircleCheck"
                        className="w-16 h-16 mx-auto mt-3 text-success"
                    />
                    <div className="mt-5 text-3xl">Solicitud enviada</div>
                    <div className="mt-2 text-slate-500">
                        Tu solicitud ha sido enviada correctamente.
                    </div>
                </div>

                <div className="px-5 pb-8 text-center">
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
                        ¿Por qué veo este mensaje?
                    </a>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}

export default SuccessModal;