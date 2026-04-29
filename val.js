
function validateTask(task) {
  if (task.trim() === "") {
    alert("No puede estar vacío");
    return false;
  }

  if (task.length < 3) {
    alert("mínimo 3 caracteres");
    return false;
  }

  return true;
}