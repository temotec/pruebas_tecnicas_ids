function myMethod(success) {
    return new Promise(async(resolve, reject) => {
        try {
            const serviceRequest = new Promise((serviceResolve, serviceReject) => {
                const tiempo = success ? Math.random() * 10000 : 15000;
                setTimeout(() => {
                    success
                    ? serviceResolve('esta es la respuesta del servidor')
                    : serviceReject('error: el servicio no esta disponible');
                }, tiempo);
            });

            const timeout = new Promise((_, rejectTimeout) => {
                setTimeout(() => rejectTimeout('error el servicio no esta disponible'), 12000);
            });

            const result = await Promise.race([serviceRequest, timeout]);
            resolve(result);
        }catch (error) {
            reject(error);
        }
    });
}
myMethod(true).then(console.log).catch(console.error);
myMethod(false).then(console.log).catch(console.error);