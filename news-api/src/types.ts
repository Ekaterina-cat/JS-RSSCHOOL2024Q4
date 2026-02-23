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
export type Options = Record<string, string>;

export interface RequestParams {
    endpoint: string;
    options?: Options;
}
export interface SourcesType {
    category: string;
    country: string;
    description: string;
    id: string;
    language: string;
    name: string;
    url: string;
}
export interface DrawNewsType {
    status: string;
    articles?: NewsType[];
}
export interface DrawSourcesType {
    status: string;
    sources: SourcesType[];
}
export type Method = 'GET' | 'POST';
