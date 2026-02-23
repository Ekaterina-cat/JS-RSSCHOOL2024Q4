import { DrawNewsType, DrawSourcesType } from '../../types';
import News from './news/news';
import Sources from './sources/sources';

export class AppView {
    private readonly news = new News();
    private readonly sources = new Sources();

    drawNews(data: DrawNewsType) {
        const values = data?.articles ? data?.articles : [];
        this.news.draw(values);
    }

    drawSources(data: DrawSourcesType) {
        const values = data?.sources ? data?.sources : [];
        this.sources.draw(values);
    }
}

export default AppView;
