 let boxes = document.querySelectorAll(".box");
 let resetgamebtn = document.querySelector("#reset-btn");
 let newgamebtn = document.querySelector("#new-btn");
 let msgContainer = document.querySelector("#msg-container");
 let msg = document.querySelector("#msg");

 let turnO = true;

 const winPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
 ];
 
 const resetGame = () =>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
 };

 boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if(turnO){
            box.innerText = "O";
            turnO = false;

        }
        else{
            box.innerText = 'X';
            turnO = true; 
        }
        box.disabled = true;
        
        checkWinner();
    });
 });

 const disableBoxes = () =>{
    boxes.forEach(box => box.disabled = true);
 };

  const enableBoxes = () =>{
    boxes.forEach(box =>{
        box.disabled = false;
        box.innerText = "";
    });
 };

 const showWinner = (winner) =>{
        msg.innerText = `Congratulations, Winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
 };

 const checkDraw = () =>{
    let filled = 0;
    boxes.forEach(box =>{
        if(box.innerText !== ""){
            filled++;
        }
    });

    if(filled === 9){
        msg.innerText = "It's a Draw!";
        msgContainer.classList.remove("hide");
    }
 };

 const checkWinner = () =>{
    let winnerFound = false;

    for (let pattern of winPatterns){
        let [a,b,c] = pattern;
        let pos1 = boxes[a].innerText;
        let pos2 = boxes[b].innerText;
        let pos3 = boxes[c].innerText;

        if(pos1 != "" && pos1 === pos2 && pos2 === pos3){
            
            showWinner(pos1);
            winnerFound = true;
            break;
        }
        
        
    }
    if(!winnerFound){
        checkDraw();
    }
 };

 newgamebtn.addEventListener("click", resetGame);
 resetgamebtn.addEventListener("click", resetGame);