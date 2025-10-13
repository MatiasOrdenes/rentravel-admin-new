import React, {useRef} from "react";
import Dialog from "@/components/Base/Headless/Dialog";
import type {BooleanState, ConfirmModal} from "@/types/components/common";
import Lucide from "@/components/Base/Lucide";
import Button  from "@/components/Base/Button"
import {useTranslation} from "react-i18next";

type Props = {
    show : boolean,
    setShow: BooleanState,
    data : ConfirmModal,
}

function Main ({
    show,
    setShow,
    data,
}: Props) {
    const confirmRef = useRef(null)
    const {t} = useTranslation("common");
    return (
        <>
            <Dialog open={show} onClose={()=> {
                setShow(false);
            }}
            >
                <Dialog.Panel>
                    <div className="p-5 text-center">
                        <Lucide icon="CircleX" className="w-16 h-16 mx-auto mt-3 text-red-400" />

                        <div className="mt-5 text-3xl">{data.question}</div>
                        <div className="mt-2 text-slate-500">
                            {data.description}
                        </div>
                    </div>
                    <div className="px-5 pb-8 text-center">
                        <Button
                            type="button"
                            variant="outline-secondary"
                            onClick={() => {
                                setShow(false);
                            }}
                            className="w-24 mr-1"
                        >
                            No
                        </Button>
                        <Button
                            type="button"
                            variant="danger"
                            className=""
                            ref={confirmRef}
                            onClick={() => {data.onConfirm()}}
                        >
                            {t("confirm-button")}
                        </Button>
                    </div>
                </Dialog.Panel>
            </Dialog>

        </>
    );
}

export default Main;