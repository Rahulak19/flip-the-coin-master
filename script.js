(()=>{
    const randomBtn = document.getElementById("random-btn");

    randomBtn.addEventListener('click',()=>{
        const result = Math.random()<0.5 ? "Heads" : "Tails";
        const coin = document.getElementById("img-head");
        const resultText = document.getElementById("coin-result");
        resultText.textContent = result;
       // const tails = document.getElementById("img-tails");
        if(result === "Heads"){
           coin.src = "./resources/heads.svg"
        }else{
            coin.src = "./resources/tails.svg"
        }
    })
})()