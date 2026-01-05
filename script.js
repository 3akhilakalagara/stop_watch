let hr=0;
let mi=0;
let sec=0;
let interval=null;
let refElem=document.getElementById("ref");
let begin=false;
let sand = document.getElementById("sand");





function start() {
    if (begin==true){
        return;
    }
    begin=true;
    sand.classList.add("flip");
    interval=setInterval(function () {
        sec++;                 

        if (sec >= 60) {
            mi++;
            sec = 0;
        }

        if (mi >= 60) {
            hr++;
            mi = 0;
        }

        if (hr >= 12) {         
            hr = 0;
        }
        let h = hr < 10 ? "0" + hr : hr;
        let m = mi < 10 ? "0" + mi : mi;
        let s = sec < 10 ? "0" + sec : sec;

        refElem.innerText =h+" : "+m+" : "+s;

    }, 1000);
}



function stop(){
    clearInterval(interval);
    sand.classList.remove("flip");

}

function reset() {
    clearInterval(interval);
    begin = false;

    hr = 0;
    mi = 0;
    sec = 0;

    refElem.innerText = "00 : 00 : 00";
}
