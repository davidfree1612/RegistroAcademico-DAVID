// index.js
import inquirer from "inquirer";
import chalk from "chalk";
import RegistroAcademico from "./models/RegistroAcademico.js";

const registro = new RegistroAcademico();

async function menu() {
  let salir = false;
  while (!salir) {
    const { opcion } = await inquirer.prompt([
     {
  type: "select",
  name: "opcion",
  message: "Selecciona una opción:",
  choices: [
    { name: "Añadir clase", value: "Añadir clase" },
    { name: "Añadir estudiante", value: "Añadir estudiante" },
    { name: "Asignar nota", value: "Asignar nota" },
    { name: "Mostrar registro", value: "Mostrar registro" },
    { name: "Salir", value: "Salir" }
  ]
}
    ]);

    switch (opcion) {
      case "Añadir clase":
        const { clase } = await inquirer.prompt([
          { name: "clase", message: "Nombre de la clase:" }
        ]);
        registro.agregarClase(clase);
        break;

      case "Añadir estudiante":
        const { estudiante } = await inquirer.prompt([
          { name: "estudiante", message: "Nombre del estudiante:" }
        ]);
        registro.agregarEstudiante(estudiante);
        break;

      case "Asignar nota":
        const { nombreEst, claseNota, nota } = await inquirer.prompt([
          { name: "nombreEst", message: "Nombre del estudiante:" },
          { name: "claseNota", message: "Clase:" },
          { name: "nota", message: "Nota:" }
        ]);
        registro.asignarNota(nombreEst, claseNota, nota);
        break;

      case "Mostrar registro":
        registro.mostrarRegistro();
        break;

      case "Salir":
        salir = true;
        console.log(chalk.green("Saliendo del sistema..."));
        break;
    }
  }
}

menu();
