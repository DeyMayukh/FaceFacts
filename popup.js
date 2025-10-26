document.addEventListener('DOMContentLoaded', function() {
	const stype = localStorage.getItem("md1234stype"); 
	if(stype!=null && stype.length>0){
		console.log('already exists' + stype);
		document.getElementById("stype").value = stype;
		document.getElementById("scond").value =  localStorage.getItem("md1234scond");
		document.getElementById("htype").value =  localStorage.getItem("md1234htype");
		document.getElementById("allergic").value =  localStorage.getItem("md1234allergic");
		document.getElementById("age").value = localStorage.getItem("md1234age");
		const myForm = document.getElementById('skinCare');
		const myFinalMsg = document.getElementById('finalMsg');
		myFinalMsg.style.display = 'block'; // Or original display type
		myForm.style.display = 'none'; // Or original display type
	}
	document.getElementById("mysave").addEventListener("click", handleClick);
	document.getElementById("myEdit").addEventListener("click", handlEdit);
	document.getElementById("mycancel").addEventListener("click", handlCancel);
	document.getElementById("myclose").addEventListener("click", handlCancel);
});

console.log("This is a popup!")
function handleClick(event){
	console.log('handleClick Called');
	let stype = document.getElementById("stype").value;
	let scond = document.getElementById("scond").value;
	let htype = document.getElementById("htype").value;
	let allergic = document.getElementById("allergic").value;
	let age = document.getElementById("age").value;
	console.log('in the debug statement' + stype);
	localStorage.setItem("md1234stype", stype);
	localStorage.setItem("md1234scond", scond);
	localStorage.setItem("md1234htype", htype);
	localStorage.setItem("md1234allergic", allergic);
	localStorage.setItem("md1234age", age);
	const myForm = document.getElementById('skinCare');
	const myFinalMsg = document.getElementById('finalMsg');
	myFinalMsg.style.display = 'block'; // Or original display type
	myForm.style.display = 'none'; // Or original display type
	console.log('handleClick End');
	//return false; // prevent further bubbling of event
	return;
  }
  
  
function handlEdit(event){
	const myForm = document.getElementById('skinCare');
	const myFinalMsg = document.getElementById('finalMsg');
	myFinalMsg.style.display = 'none'; // Or original display type
	myForm.style.display = 'block'; // Or original display type
	return;
}

function handlCancel(event){
	window.close();
	return;
}