import { NewsType } from '../../../types';
import './news.css';

class News {
    draw(data: NewsType[]) {
        const news = data.length >= 10 ? data.filter((_item: NewsType, idx: number) => idx < 10) : data;

        const fragment = window.document.createDocumentFragment();
        const newsItemTemp: HTMLTemplateElement | null = document.querySelector('#newsItemTemp');

        news.forEach((item: NewsType, idx: number) => {
            const newsClone = newsItemTemp?.content.cloneNode(true) as DocumentFragment;

            if (idx % 2) newsClone?.querySelector('.news__item')?.classList.add('alt');
            const photoElem: HTMLElement | null = newsClone.querySelector('.news__meta-photo');
            if (photoElem) {
                photoElem.style.backgroundImage = `url(${
                    item.urlToImage || 'img/news_placeholder.jpg'
                })`;
            }
            const authorElem: HTMLElement | null = newsClone.querySelector('.news__meta-author');
            if (authorElem) {
                authorElem.textContent = item.author || item.source.name;
            }
            const dataElem: HTMLElement | null = newsClone.querySelector('.news__meta-date');
            if (dataElem) {
                dataElem.textContent = item.publishedAt
                .slice(0, 10)
                .split('-')
                .reverse()
                .join('-');
            }
            const titleElem: HTMLElement | null = newsClone.querySelector('.news__description-title');
            if (titleElem) {
                titleElem.textContent = item.title;
            }
            const sourceElem: HTMLElement | null = newsClone.querySelector('.news__description-source');
            if (sourceElem) {
                sourceElem.textContent = item.source.name;
            }
            const descriptionElem: HTMLElement | null = newsClone.querySelector('.news__description-content');
            if (descriptionElem) {
                descriptionElem.textContent = item.description;
            }
            const readMoreLink: HTMLElement | null = newsClone.querySelector('.news__read-more a');
            if (readMoreLink) {
                readMoreLink.setAttribute('href', item.url);
            }

            fragment.append(newsClone);
        });
        const newsElem: HTMLElement | null = document.querySelector('.news');
        if (newsElem) {
          newsElem.innerHTML = '';
          newsElem.appendChild(fragment);
        }
        
    }
}

export default News;
