multi=document.getElementById("multi")

multi.addEventListener("submit", function(event) {
	event.preventDefault();
	const datos= new FormData(multi);
	console.log(datos.get("num1"));
	console.log(datos.get("num2"));
	const r=Number(datos.get("num1"))* Number(datos.get("num2"));
	const resultado=document.getElementById("resultado")
	resultado.innerHTML=r;
})

