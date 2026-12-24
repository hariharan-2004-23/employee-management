let count=0;

function updateCount(){
    document.getElementById("count").innerHTML=count;
}

function increment(){
    count++;
    updateCount();
}

function decrement(){
    count--;
    updateCount();
}

function reset(){
    count=0;
    updateCount();
}


