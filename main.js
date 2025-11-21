
const Me = { // Object
    age: 17,
    sex: "Male",
    height: "169cm",
    weight: "45kg",
    no: "09949009811",
    gmail: "laganzon.ii@gmail.com"
};
var x = 0; // Variable

function showInf() { // Function
    if (x == 0) { // Conditional
        document.getElementById('age').innerHTML = "Age: " + Me.age;
        document.getElementById('sex').innerHTML = "Sex: " + Me.sex;
        document.getElementById('height').innerHTML = "Height: " + Me.height;
        document.getElementById('weight').innerHTML = "Weight: " + Me.weight;
        document.getElementById('cNo').innerHTML = "Contact NO.: " + Me.no;
        document.getElementById('gml').innerHTML = "Gmail: " + Me.gmail;
        document.getElementById('inf').innerHTML = "Hide";
        x =+ 1; // Operator
    } else {
        document.getElementById('age').innerHTML = "";
        document.getElementById('sex').innerHTML = "";
        document.getElementById('height').innerHTML = "";
        document.getElementById('weight').innerHTML = "";
        document.getElementById('cNo').innerHTML = "";
        document.getElementById('gml').innerHTML = "";
        document.getElementById('inf').innerHTML = "Information";
        x -= 1;
    }
}

function goIntro(x) {
    x.scrollIntoView(false, { behavior: 'smooth' });
}

function goAbtme(x) {
    globalThis. scrollTo({ top: 580, left: 0, behavior: "smooth" });
}

function goSkills(x) {
    x.scrollIntoView(true, { behavior: 'smooth' });
}