"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./news.css");
class News {
    draw(data) {
        const news = data.length >= 10 ? data.filter((_item, idx) => idx < 10) : data;
        const fragment = window.document.createDocumentFragment();
        const newsItemTemp = document.querySelector('#newsItemTemp');
        news.forEach((item, idx) => {
            var _a;
            const newsClone = newsItemTemp === null || newsItemTemp === void 0 ? void 0 : newsItemTemp.content.cloneNode(true);
            if (idx % 2)
                (_a = newsClone === null || newsClone === void 0 ? void 0 : newsClone.querySelector('.news__item')) === null || _a === void 0 ? void 0 : _a.classList.add('alt');
            const photoElem = newsClone.querySelector('.news__meta-photo');
            if (photoElem) {
                photoElem.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`;
            }
            const authorElem = newsClone.querySelector('.news__meta-author');
            if (authorElem) {
                authorElem.textContent = item.author || item.source.name;
            }
            const dataElem = newsClone.querySelector('.news__meta-date');
            if (dataElem) {
                dataElem.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-');
            }
            const titleElem = newsClone.querySelector('.news__description-title');
            if (titleElem) {
                titleElem.textContent = item.title;
            }
            const sourceElem = newsClone.querySelector('.news__description-source');
            if (sourceElem) {
                sourceElem.textContent = item.source.name;
            }
            const descriptionElem = newsClone.querySelector('.news__description-content');
            if (descriptionElem) {
                descriptionElem.textContent = item.description;
            }
            const readMoreLink = newsClone.querySelector('.news__read-more a');
            if (readMoreLink) {
                readMoreLink.setAttribute('href', item.url);
            }
            fragment.append(newsClone);
        });
        const newsElem = document.querySelector('.news');
        if (newsElem) {
            newsElem.innerHTML = '';
            newsElem.appendChild(fragment);
        }
    }
}
exports.default = News;
