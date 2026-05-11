const formulario = document.getElementById("formulario");
const listaUsuarios = document.getElementById("listaUsuarios");

formulario.addEventListener("submit", function(e){

  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;

  if(nombre === "" || correo === ""){
    alert("Todos los campos son obligatorios");
    return;
  }

  const div = document.createElement("div");

  div.classList.add("usuario");

  div.innerHTML = `
    <strong>${nombre}</strong><br>
    ${correo}
    <br>
    <button class="eliminar">Eliminar</button>
  `;

  div.querySelector(".eliminar").addEventListener("click", function(){
    div.remove();
  });

  listaUsuarios.appendChild(div);

  formulario.reset();

});