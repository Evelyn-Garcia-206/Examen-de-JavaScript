const eventListeners = {};

function myAddEventListener(eventName, callback) {
  if (!eventListeners[eventName]) {
    eventListeners[eventName] = [];
  }
  eventListeners[eventName].push(callback);
}

function myDispatchEvent(eventName, eventObject) {
  const listeners = eventListeners[eventName];
  if (listeners) {
    listeners.forEach(callback => callback(eventObject));
  }
}

// Probar evento con salida en pantalla
function probarEvento() {
  const output = document.getElementById("output6");
  output.textContent = "";

  myAddEventListener('my-event', ({ data }) => {
    const msg = `Hola mi nombre es ${data.name} ${data.last}`;
    output.textContent = msg;
  });

  myDispatchEvent('my-event', { data: { name: 'Juan', last: 'Gonzalez' } });
}
