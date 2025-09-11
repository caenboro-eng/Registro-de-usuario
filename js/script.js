// Activar modo estricto

"user strict"

// Importar elementos desde el modulo

import * as libreria from "./libreria.js";

//----------------------------------------------------------
//PROGRAMA PRINCIPIAL
// ---------------------------------------------------------
// Configutacion inical y carga de datos desde local Storage

//libreria.configurarLocalStorage();

libreria.configurarLocalStorage();

// Registro de ususarios
botonRegistrar.addEventListener("click", libreria.registrarContacto);

// Mostar/Ocultar Datos
botonMostrar.addEventListener("click", libreria.logicaBotonMostrar );

//Busqueda por nombre en tiempo real
inputFiltro.addEventListener("input", libreria.filtrarContactos); 

// Delegacion de eventos en la tabla  (Editar y Eliminar)
tablaDatos.addEventListener("click", libreria.delegarEventosTabla);

