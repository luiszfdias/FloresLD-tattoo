function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")
  /*Chamar a tag da imagem do CSS*/
  const img = document.querySelector("#profile img")
  /*Substituir Imagem*/
  if (html.classList.contains("light")) {
    /*Se estiver light, muda o atributo, nesse caso a foto para light*/
    img.setAttribute("src", "assets/avatar-light.png")
  } else {
    img.setAttribute("src", "assets/avatar-black.png")
  }
}
