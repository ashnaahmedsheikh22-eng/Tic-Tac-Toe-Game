let btn = document.querySelectorAll(".tac");
let reset = document.getElementById("reset");
let turno = true;

const array1 = [
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[6,4,2],[0,4,8]
];

btn.forEach((tac) =>{
    tac.addEventListener("click" , () =>{
        console.log("button was clicked")
        if(turno === true){
            tac.innerText = "o";
            tac.style.color = "cyan"
            turno = false;
            
        }
        else{
            tac.innerText = "x";
            tac.style.color = "red"
            turno = true;
        }
        tac.disabled = true;
        checkwinner();
    })
})

reset.onclick = () => {
  btn.forEach(cell => {
    cell.innerText = "";
    cell.disabled = false;
    cell.style.color = "";
    msg.textContent = "";
  });
  turno = true;
};

const resetGame = () => {
  btn.forEach(button => {
    button.innerText = "";
    button.disabled = false;
  });
  msg.textContent = "";
};

let msg = document.getElementById("msg");

const checkwinner = ()=>{
    for(let array of array1){
        let pos1 = btn[array[0]].innerText;
        let pos2 = btn[array[1]].innerText;
        let pos3 = btn[array[2]].innerText;
        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                msg.textContent = `Winner is ${pos1} 🎉`
                setTimeout(resetGame,2000);
                return;
            }
        }
    }
}
