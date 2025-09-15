let computerChoice;
let computerChoiceText;
let result;
let userChoice;
function randomchoice(){
computerChoice=Math.floor(Math.random()*3 +1);
}
function random(){
    if(computerChoice==1){
        computerChoiceText=`👊 Rock`;}
        else if(computerChoice==2){
            computerChoiceText=`✋ Paper`;

        }
        else{
            computerChoiceText=`✌️ Scissiors`;
        }
    

}
function upDateValue(userChoice,computerChoiceText,result){
    document.querySelector(`#result`).innerHTML=`<br>
        your choice ${userChoice} <br>
        I choce ${computerChoiceText}. <br>
        And the result is: ${result}`;
        

}


function rock(){
    //computerChoice=Math.floor(Math.random()*3 +1);
    randomchoice(); 
    random();   
    upDateValue(`👊 Rock`,computerChoiceText,result);
        if(computerChoiceText==`👊 Rock`){
            result=`Tie`;

        }
        else if(computerChoiceText==`✋ Paper`){
            result=`I won`;
        }
        else{
            result=`You won`;
        }
    }


    function paper(){
    //computerChoice=Math.floor(Math.random()*3 +1);
    randomchoice();
    random();    
    upDateValue(`✋ Paper`,computerChoiceText,result);
        if(computerChoiceText==`👊 Rock`){
            result=`I won`;

        }
        else if(computerChoiceText==`✋ Paper`){
            result=`Tie`;
        }
        else{
            result=`You won`;
        }
    }
    function Scissiors(){
    //computerChoice=Math.floor(Math.random()*3 +1);
    randomchoice();
    random();  
    upDateValue(`✌️ Scissiors`,computerChoiceText,result);

    
      
        if(computerChoiceText==`👊 Rock`){
            result=`I won`;

        }
        else if(computerChoiceText==`✋ Paper`){
            result=`you won`;
        }
        else{
            result=`Tie`;
        }
    }





    

