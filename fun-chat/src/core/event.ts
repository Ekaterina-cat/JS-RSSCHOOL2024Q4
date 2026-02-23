class EventEmitter {
    private events: { [key: string]: Function[] } = {};
  
    public on(event: string, listener: Function) {
      if (!this.events[event]) {
        this.events[event] = [];
      }
      this.events[event].push(listener);
    }
  
    public emit(event: string, ...args: unknown[]) {
      if (this.events[event]) {
        this.events[event].forEach((listener) => listener(...args));
      }
    }
  }
  const eventEmmiter = new EventEmitter();
  export default eventEmmiter;