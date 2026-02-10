import { sumar , multiplicar } from "./sumador.js";

const first = document.querySelector("#primer-numero");
const second = document.querySelector("#segundo-numero");
const form = document.querySelector("#sumar-form");
const div = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumber = Number.parseInt(first.value);
  const secondNumber = Number.parseInt(second.value);

  div.innerHTML = "<p>" + sumar(firstNumber, secondNumber) + "</p>";
});

const firstMult = document.querySelector("#primer-numero-mult");
const secondMult = document.querySelector("#segundo-numero-mult");
const formMult = document.querySelector("#multiplicar-form");

formMult.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumberMult = Number.parseInt(firstMult.value);
  const secondNumberMult = Number.parseInt(secondMult.value);

  div.innerHTML += "<p>" + multiplicar(firstNumberMult, secondNumberMult) + "</p>";
});