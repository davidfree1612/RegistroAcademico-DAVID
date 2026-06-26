import Estudiante from "./Estudiante.js";
import chalk from "chalk";
import fs from "fs";

class RegistroAcademico {
  constructor() {
    if (fs.existsSync("registro.json")) {
      const datos = JSON.parse(fs.readFileSync("registro.json"));
      // Reconstruir instancias de Estudiante
      this.estudiantes = datos.estudiantes.map(e => {
        const est = new Estudiante(e._nombre);
        est._clases = e._clases; // restaurar clases y notas
        return est;
      });
      this.clases = datos.clases || [];
    } else {
      this.estudiantes = [];
      this.clases = [];
    }
  }

  guardarDatos() {
    const datos = {
      estudiantes: this.estudiantes,
      clases: this.clases
    };
    fs.writeFileSync("registro.json", JSON.stringify(datos, null, 2));
  }

  agregarClase(nombreClase) {
    this.clases.push(nombreClase);
    console.log(chalk.yellow(`Clase "${nombreClase}" añadida.`));
    this.guardarDatos();
  }

  agregarEstudiante(nombre) {
    const estudiante = new Estudiante(nombre);
    this.estudiantes.push(estudiante);
    console.log(chalk.green(`Estudiante "${nombre}" registrado.`));
    this.guardarDatos();
  }

  asignarNota(nombreEstudiante, clase, nota) {
    const estudiante = this.estudiantes.find(e => e.nombre === nombreEstudiante);
    if (estudiante) {
      estudiante.agregarClase(clase, nota);
      console.log(chalk.blue(`Nota ${nota} asignada en ${clase} a ${nombreEstudiante}.`));
      this.guardarDatos();
    } else {
      console.log(chalk.red("Estudiante no encontrado."));
    }
  }

  mostrarRegistro() {
    console.log(chalk.bgBlue.white("\n=== Registro Académico ==="));
    this.estudiantes.forEach(e => e.mostrarInfo());
  }
}

export default RegistroAcademico;
