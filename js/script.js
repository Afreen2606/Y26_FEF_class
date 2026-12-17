let name="ABC";
const age="20";

document.getElementById("StudentName").textContent =
"NAME : "+name;
document.getElementById("StudentAge").textContent =
"AGE : "+age;
document.getElementById("Result").innerHTML =
"NAME : "+name + "<br> AGE : "+age;
document.write("NAME : "+name+"<br>");
document.write("AGE : "+age);
function greet(){
    alert("HELLO STUDENTS");
}
//greet();

let s_name="sita";
    let c1= 95;
    let c2= 90;
    let c3= 97;

    //function declaration
    function Total(a,b,c){
        return a+b+c;
    }

    //function call
   let sum= Total(c1,c2,c3);

   document.write("<br>"+"Total value is "+sum+"<br>");


