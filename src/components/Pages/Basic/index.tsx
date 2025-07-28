import PageHeader from "@/components/Common/PageHeader";
import ContentCard from "@/components/Common/ContentCard";
import {BasicPage} from "@/types/components/common";


function Main({title, cardTitle, children} : BasicPage) {
    return (
        <>
            <div className="col-span-12">
                <PageHeader title={title.title} description={title.description} icon={title.icon} />
                <ContentCard title={cardTitle}>
                    {children}
                </ContentCard>
            </div>
        </>
    );
}

export default Main;