let qrbox=document.getElementById("qrbox");
let qrimage=document.getElementById("qrimage");
let inputurl=document.getElementById("input-url");

function generate(){
  if(inputurl.value.length > 0){
      qrimage.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + inputurl.value;
      qrimage.classList.add("show");
      inputurl.classList.remove("error");
  }
  else{
    inputurl.classList.add("error");
      }
}
