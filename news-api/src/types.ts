interface Source {
    id: string;
    name: string;
}
export interface NewsType {
    source: Source;
    author: string;
    title: string;
    description: string;
    url: string;
    urlToImage: string;
    content: string;
    publishedAt: string;
}
