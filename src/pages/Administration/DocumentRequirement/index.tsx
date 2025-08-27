import Crud from "@/components/Crud";
import {useDocumentRequirementService} from "@/pages/Administration/DocumentRequirement/useDocumentRequirementService";
import {EntityNames} from "@/utils/entities";


function Main() {
    const {
        endpoint,
        columns,
        actions,
    } = useDocumentRequirementService();

    return (
        <>
            <Crud
                title={EntityNames.DOCUMENT_REQUIREMENT}
                endpoint={endpoint}
                columns={columns}
                actions={actions}
            >
            </Crud>
        </>
    );
}

export default Main;