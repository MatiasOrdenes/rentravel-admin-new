import BasicPage from "@/components/Pages/Basic"

function Main() {
    return (
        <BasicPage
            title={{
                title: "Home",
                description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                icon : "BrainCog"
            }}
            cardTitle={"home card"}
        >
            <p>
                lorem ipsum content
            </p>
        </BasicPage>
    );
}

export default Main;
