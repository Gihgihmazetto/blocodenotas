const local = document.querySelector('#talocal');
const sessao = document.querySelector('#tasessao');
const limparlocal = document.querySelector('#limparlocal');
const limparsessao = document.querySelector('#limparsessao');
const countlocal = document.querySelector('#countLocal');
const countsessao = document.querySelector('#countSessao');


local.addEventListener('input', () => {
    localStorage.setItem('local', local.value);
    countlocal.textContent = `${local.value.length} caracteres`;

}); 
local.value = localStorage.getItem('local'); 

sessao.addEventListener('input', () => {
    sessionStorage.setItem('sessao', sessao.value);
    countsessao.textContent = `${sessao.value.length} caracteres`;

}); 
sessao.value = sessionStorage.getItem('sessao'); 

limparlocal.addEventListener('click', () => {
    talocal.value = "";
    localStorage.removeItem('limparlocal', limparlocal.value);
    countlocal.textContent = `${limparlocal.value.length} caracteres`;
}); 

limparsessao.addEventListener('click', () => {
    tasessao.value = "";
    localStorage.removeItem('limparsessao', limparsessao.value);
    countsessao.textContent = `${limparsessao.value.length} caracteres`;
}); 



