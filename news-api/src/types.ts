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
export interface Options {
    [key: string]: string;
}
export interface RequestParams {
    endpoint: string;
    options?: {
        [key: string]: string | number;
    };
}
