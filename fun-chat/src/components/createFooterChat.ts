import CreateHTMLElement from '../core/createHTMLElements';

class CreateFooterChat {
  container = new CreateHTMLElement('section', { class: 'footer_chat' });
  titleCourse = new CreateHTMLElement('h3', { class: 'title_course' }, 'RSSchool');
  nameDeveloper = new CreateHTMLElement(
    'a',
    { class: 'name_developer', href: 'https://github.com/Ekaterina-cat' },
    'Katsiaryna Dounar'
  );
  yearCreation = new CreateHTMLElement('h3', { class: 'year_creation' }, '2025');
  constructor() {}
  render(): HTMLElement {
    this.container
      .getElement()
      .append(this.titleCourse.getElement(), this.nameDeveloper.getElement(), this.yearCreation.getElement());
    return this.container.getElement();
  }
}

export default CreateFooterChat;
