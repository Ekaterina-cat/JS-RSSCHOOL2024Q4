import { DrawNewsType, DrawSourcesType } from '../../types';
import AppLoader from './appLoader';

class AppController extends AppLoader {
    getSources(callback: (data: DrawSourcesType) => void) {
        super.getResp(
            {
                endpoint: 'sources',
            },
            callback
        );
    }

    getNews(e: Event, callback: (data: DrawNewsType) => void) {
        let target = e.target;
        const newsContainer = e.currentTarget;

        while (target !== null && target !== newsContainer) {
            if (target instanceof HTMLElement && target.classList.contains('source__item')) {
                const sourceId: string | null = target.getAttribute('data-source-id');
                if (sourceId === null) {
                    throw new Error('Attribute missing data-source-id');
                }
                if (newsContainer instanceof HTMLElement && newsContainer?.getAttribute('data-source') !== sourceId) {
                    newsContainer?.setAttribute('data-source', sourceId);
                    super.getResp(
                        {
                            endpoint: 'everything',
                            options: {
                                sources: sourceId,
                            },
                        },
                        callback
                    );
                }
                return;
            }
            if (target instanceof HTMLElement) {
                target = target.parentNode;
            }
        }
    }
}

export default AppController;
