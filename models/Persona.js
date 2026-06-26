// Clase base: Abstracción y Encapsulamiento
class Persona {
  constructor(nombre) {
    this._nombre = nombre; // atributo privado
  }

  get nombre() {
    return this._nombre;
  }
}

export default Persona;
