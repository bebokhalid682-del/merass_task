let merassValue = +prompt("Enter Merass Value ");
let isWifealive = confirm("Is Wife Alive ?");
let mailNumber = +prompt("Enter Mail Number");
let femailNumber = +prompt("Enter Femail Number");
if(isWifealive == true){
    let wifeValue = merassValue * 1/8 ;
    merassValue = merassValue - wifeValue ;
    let femailValue = merassValue / (mailNumber * 2 + femailNumber);
    let mailValue = femailValue * 2 ;
    document.writeln("نصيب الزوجة = " + wifeValue);
    document.writeln(" نصيب الولد = " + mailValue);
    document.writeln("نصيب البنت = " + femailValue);
}else{
    let femailValue = merassValue / (mailNumber * 2 + femailNumber);
    let mailValue = femailValue * 2 ;
    document.writeln("نصيب الولد = " + mailValue);
    document.writeln("نصيب البنت = " + femailValue);
}