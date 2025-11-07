const input = document.getElementById("itemInput");
const imgInput = document.getElementById("imgInput");
const addBtn = document.getElementById("addBtn");
const msg = document.getElementById("msg");
const lista = document.getElementById("lista");

addBtn.addEventListener("click", () => {
  const texto = input.value.trim();
  const file = imgInput.files[0];

  if (texto.length < 5) {
    showMessage("O item deve ter no mínimo 5 caracteres!", "error");
    return;
  }

  const li = document.createElement("li");
  const leftDiv = document.createElement("div");
  leftDiv.style.display = "flex";
  leftDiv.style.alignItems = "center";

  if (file) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    leftDiv.appendChild(img);
  }

  const span = document.createElement("span");
  span.textContent = texto;
  leftDiv.appendChild(span);

  li.appendChild(leftDiv);

  const btns = document.createElement("div");
  btns.classList.add("btns");

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.classList.add("edit");

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.classList.add("delete");

  const upBtn = document.createElement("button");
  upBtn.textContent = "🔼";
  upBtn.classList.add("up");

  const downBtn = document.createElement("button");
  downBtn.textContent = "🔽";
  downBtn.classList.add("down");

  btns.append(editBtn, delBtn, upBtn, downBtn);
  li.appendChild(btns);
  lista.appendChild(li);

  input.value = "";
  imgInput.value = "";
  showMessage("Item adicionado com sucesso!", "success");

  // Editar texto
  editBtn.addEventListener("click", () => {
    const novoTexto = prompt("Edite o texto:", span.textContent);
    if (novoTexto && novoTexto.trim().length >= 5) {
      span.textContent = novoTexto.trim();
      showMessage("Item editado com sucesso!", "success");
    } else {
      showMessage("Texto inválido. Mínimo 5 caracteres.", "error");
    }
  });

  // Excluir item
  delBtn.addEventListener("click", () => {
    li.remove();
    showMessage("Item removido!", "success");
  });

  // Mover para cima
  upBtn.addEventListener("click", () => {
    if (li.previousElementSibling) {
      lista.insertBefore(li, li.previousElementSibling);
    }
  });

  // Mover para baixo
  downBtn.addEventListener("click", () => {
    if (li.nextElementSibling) {
      lista.insertBefore(li.nextElementSibling, li);
    }
  });
});

function showMessage(text, type) {
  msg.textContent = text;
  msg.style.color = type === "success" ? "green" : "red";
  setTimeout(() => msg.textContent = "", 2000);
}