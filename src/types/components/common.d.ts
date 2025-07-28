const { icons } = lucideIcons;

export type PageTitle = {
    icon? : keyof typeof icons;
    title : string;
    description? : string;
}

export type PageContent = React.Node;

export type BasicPage = {
    title : PageTitle;
    cardTitle? : string;
    children? : PageContent;
}

export type CrudProps = {
    title : string;
}