var name="Mrs thangamani";
document.write(name.toUpperCase()+"<br>");
document.write(name.toLowerCase()+"<br>");
document.write(name.startsWith('M')+"<br>");
var sentence="Methods are useful"
var patt=new RegExp("od");
var res=patt.test(sentence);
document.write(res+"<br>");
for (i=0;i<5;i++)
{
    document.write(i+ "Vir"+"<br>")
}
var day;
switch(new Date().getDay())
{
    case 0:
    day="Sunday";break;
     case 1:
    day="Monday";break;
     case 2:
    day="Tuesday";break;
     case 3:
    day="Wednesday";break;
     case 4:
    day="Thursday";break;
     case 5:
    day="Friday";break;
     case 6:
    day="Saturday";break;
}
document.write("Today is " + day);