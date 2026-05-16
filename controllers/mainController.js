exports.getHome = (req, res) => res.send('API funcionando correctamente');
exports.getMarco = (req, res) => res.send('polo');
exports.getPing = (req, res) => res.json({ message: 'pong' });