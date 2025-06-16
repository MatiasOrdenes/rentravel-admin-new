import Lucide from "@/components/Base/Lucide";
import QuickSearch from "@/components/QuickSearch";

type QuickSearchProps = {
    quickSearch: boolean;
    setQuickSearch: (val: boolean) => void;
}

function Main({quickSearch, setQuickSearch}: QuickSearchProps) {
    return (
        <>
            <div
                className="relative justify-center flex-1 hidden xl:flex"
                onClick={() => setQuickSearch(true)}
            >
                <div className="bg-slate-50 border w-[350px] flex items-center py-2 px-3.5 rounded-[0.5rem] text-slate-400 cursor-pointer hover:bg-slate-100 transition-colors dark:bg-darkmode-800">
                    <Lucide icon="Search" className="w-[18px] h-[18px]" />
                    <div className="ml-2.5 mr-auto">Quick search...</div>
                    <div>⌘K</div>
                </div>
            </div>
            <QuickSearch
                quickSearch={quickSearch}
                setQuickSearch={setQuickSearch}
            />
        </>
    );
}

export default Main;