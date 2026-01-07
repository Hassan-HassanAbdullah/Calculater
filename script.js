let scr = document.querySelector('.scr');

function display(value){
    scr.value+=value;
}

function equal(value){
    let res = eval(scr.value);
    scr.value=res;
}

function clrscr(){
    scr.value="";
}



let btn=document.querySelectorAll('button');
btn.forEach(button => {
    button.addEventListener('click', ()=>{
        if(button.id==='AC'){
            clrscr();
        }
        else if(button.id==='C'){
            scr.value=scr.value.slice(0,-1);
        }
        else if(button.id === 'equal'){
            equal();
        }else
        display(button.textContent);
    })
});