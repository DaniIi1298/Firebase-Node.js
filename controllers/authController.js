const admin = require('firebase-admin');

// Mostrar formulario de registro
exports.getRegister = (req, res) => {
  res.render('register');
};

// Registrar usuario
exports.postRegister = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userRecord = await admin.auth().createUser({ email, password });
    res.send(`Usuario creado: ${userRecord.uid}`);
  } catch (error) {
    res.send(`Error: ${error.message}`);
  }
};

// Mostrar formulario de login
exports.getLogin = (req, res) => {
  res.render('login');
};

// Iniciar sesión (con Firebase Admin solo validamos el usuario)
exports.postLogin = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await admin.auth().getUserByEmail(email);
    res.send(`Usuario logueado: ${user.email} - ${user.uid}`);
  } catch (error) {
    res.send(`Error: ${error.message}`);
  }
};

// Home
exports.getHome = (req, res) => {
  res.render('home', { user: { email: 'demo@demo.com', uid: '1234' } });
};

// Logout
exports.getLogout = (req, res) => {
  res.send('Sesión cerrada');
};
