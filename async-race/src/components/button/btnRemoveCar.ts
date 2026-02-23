import CreateHTMLElement from '../../core/htmlelement';

class RemoveCar {
  btn = new CreateHTMLElement('button', { class: 'btn-remove' }, 'REMOVE');
  container: HTMLElement;
  carId: number;

  constructor(container: HTMLElement, carId: number) {
    this.container = container;
    this.carId = carId;
    this.eventRemoveCar();
  }

  getElement(): HTMLElement {
    return this.btn.getElement();
  }

  eventRemoveCar(): void {
    this.btn.getElement().addEventListener('click', async () => {
      try {
        await this.deleteCar(this.carId);
        this.container.remove();
      } catch (error) {
        console.error('Error deleting car:', error);
      }
    });
  }

  async deleteCar(id: number): Promise<void> {
    try {
      const response = await fetch(`http://127.0.0.1:3000/garage/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Error delete machine: ${response.status}`);
      }
    } catch (error) {
      console.error('Error delete machine:', error);
      throw error;
    }
  }
}

export default RemoveCar;
