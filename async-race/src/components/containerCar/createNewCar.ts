class CreateNewCar {
  static async createCar(name: string, color: string): Promise<{ name: string; color: string; id: number }> {
    try {
      const response = await fetch('http://127.0.0.1:3000/garage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, color }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error creating machine: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating machine:', error);
      throw error;
    }
  }
}

export default CreateNewCar;
