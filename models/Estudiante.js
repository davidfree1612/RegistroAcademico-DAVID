import Persona from "./Persona.js";

// Herencia: Estudiante hereda de Persona
class Estudiante extends Persona {
  constructor(nombre) {
    super(nombre);
    this._clases = []; // lista de clases y notas
  }

  agregarClase(clase, nota) {
    this._clases.push({ clase, nota });
  }

  mostrarInfo() {
    console.log(`Estudiante: ${this.nombre}`);
    this._clases.forEach(c =>
      console.log(`Clase: ${c.clase} | Nota: ${c.nota}`)
    );
  }
}

export default Estudiante;
