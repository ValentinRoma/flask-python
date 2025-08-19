let request;
if (window.XMLHttpRequest) request = new XMLHttpRequest();
else request = new ActiveXObject("Microsoft.XMLHTTP");

const var1 = {"value1":"Vale", "value2":"Luis"};
const ser_var1 = JSON.stringify(var1);
console.log(typeof ser_var1);

var2 = '{"value1":"Vale", "value2":"Luis"}';
unser_var2 = JSON.parse(var2);
console.log(unser_var2.value2);

request.addEventListener('load', ()=>{
    let response;
    if(request.status == 200 ) response = request.response;
    else response = 'Lo sentimos, no se ha encontrado el recurso';
    console.log(JSON.parse(response).value1)
})

request.open("GET", "filename.x");

request.send();