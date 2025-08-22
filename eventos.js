const events = new Map();

function myAddEventListener(eventName, callback) {
    if (!events.has(eventName)) {
        events.set(eventName, []);
    }
    events.get(eventName).push(callback);
}

function myDispatchEvent(eventName, eventData = {}) {
    if (events.has(eventName)) {
        const customEvent = { type: eventName, data: eventData, timestamp: Date.now() };
        events.get(eventName).forEach(callback => callback(customEvent));
    }
}

// CÓDIGO DE PRUEBA CORREGIDO
myAddEventListener('my-event', (event) => {
    console.log('Hola mi nombre es ' + event.data.name + ' ' + event.data.last);
});

myDispatchEvent('my-event', {name: 'Juan', last: 'Gonzalez'});