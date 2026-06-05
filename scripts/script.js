let tabs = document.querySelectorAll('.tab');
let contents =  document.querySelectorAll ('.content');
console.log(tabs);
console.log(contents);

for(let tab of tabs){
	tab.addEventListener("click",clik);
}

function clik (event){
	let activeTab = event.target //елемент на який клікнули
	for(let tab of tabs){
		tab.classList.remove("active");
	}
	activeTab.classList.add('active');
	activeTab.getAttribute('data-target');
	let target = activeTab.getAttribute('data-target');
	console.log(target);
	
	for (let content of contents){
		if(content.getAttribute('data-id')===target){
			content.style.display='block'; //показати
		} else {
			content.style.display ='none'; //приховати
		}
	}
}

for (let content of contents){
		if(content.getAttribute('data-id')==="tab1"){
			content.style.display='block'; //показати
		} else {
			content.style.display ='none'; //приховати
		}
	}