document.querySelector(".b1").onclick = () => {
    document.querySelector(".output").innerHTML =
    "aler(this boutton is clicked now)";
    document.querySelector(".output2").innerHTML =
    "this boutton is clicked now";
};
document.querySelector(".b2").onclick = () => {
    document.querySelector(".output").innerHTML =
    "Nember=235454657";
    document.querySelector(".output2").innerHTML =
    235454657;
};
document.querySelector(".b3").onclick = () => {
    document.querySelector(".output").innerHTML=
    `We can Define throught any data type=> 1) string 2) number 3) character 4) object 5) arr1ay 6) function <br> var a; <br> let a; <br> const a;`;
    document.querySelector(".output2").innerHTML =
    "var|let|const";
};
document.querySelector(".b5").onclick = () => {
    document.querySelector(".output").innerHTML =
    "let a = 15 + 5";
    document.querySelector(".output2").innerHTML =
    15 + 5;
};
document.querySelector(".b6").onclick = () => {
    document.querySelector(".output").innerHTML =
    "let a =5 - 15";
    document.querySelector(".output2").innerHTML =
    5 - 15;
};
document.querySelector(".b8").onclick = () => {
    document.querySelector(".output").innerHTML =
    "let a = 5 / 15";
    document.querySelector(".output2").innerHTML =
    5/15;
};
document.querySelector(".b7").onclick = () => {
    document.querySelector(".output").innerHTML=
    "let a = 5 X 15";
    document.querySelector(".output2").innerHTML =
    5*15;
};
document.querySelector(".b9").onclick = () => {
    document.querySelector(".output").innerHTML=
    "let a=5 + 10/5 -(3+3) X 8 ;";
    document.querySelector(".output2").innerHTML =
    5+ 10/5 -(3+3)*8;
};
document.querySelector(".clear-output").onclick=()=>{
    document.querySelector(".output").innerHTML =
    "";
}
document.querySelector(".clear-output1").onclick=()=>{
    document.querySelector(".output2").innerHTML =
    "";
}
let cars;
console.log(typeof cars)
