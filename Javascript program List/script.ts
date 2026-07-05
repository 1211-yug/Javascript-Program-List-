//Que 1. The Four Outputs

console.log("<<<<==== Que 1. ====>>>>");

{
    let msg: string = "Welcome To Javascript and Typescript";

    console.log(msg);

    document.write(msg);

    alert(msg);

    let heading = document.getElementById("heading");

    if (heading) {
        heading.innerHTML = msg;
    }
}

// Que 2. Data Type Declaration

console.log("<<<<==== Que 2. ====>>>>");

{
    let name: string = "Yug";
    let age: number = 19;
    let isStudent: boolean = true;
    let data: any = "Hello, Yug";

    console.log(name);
    console.log(age);
    console.log(isStudent);
    console.log(data);
}


// Que 3. ES5 vs ES6 Scope

console.log("<<<<==== Que 3. ====>>>>");

{
    //var
    {
        var a: number = 10;
        console.log("Inside Block = ", a);
    }
    console.log("Outside Block = ", a);

    //let
    {
        let b: number = 20;
        console.log("Inside Block = ", b);
    }

    //const
    {
        let c: number = 30;
        console.log("Inside Block = ", c);
    }
}

// Que 4. Const Mutation

console.log("<<<<==== Que 4. ====>>>>");

{
    const student = {
        name: "Yug",
        age: 19
    };

    console.log("Before Change");
    console.log(student);

    student.name = "Prince";
    student.age = 20;

    console.log("After Change");
    console.log(student);

}

// Que 5. Simple Swapping (With Temp)

{
    let a: number = 12;
    let b: number = 14;
    let output = "";

    output += "Before Swapping <br>";
    output += "a = " + a + "<br>";
    output += "b = " + b + "<br>";

    let temp: number;
    temp = a;
    a = b;
    b = temp;

    output += "After Swapping <br>";
    output += "a = " + a + "<br>";
    output += "b = " + b;

    let demo = document.getElementById("demo");
    if (demo) {
        demo.innerHTML = output;
    }

}

// Que 6. Advanced Swapping (Without Temp)

console.log("<<<<==== Que 6. ====>>>>");

{
    let a: number = 12;
    let b: number = 11;

    console.log("Before Swapping");
    console.log("a = " + a);
    console.log("b = " + b);

    a = a + b;
    b = a - b;
    a = a - b;

    console.log("After Swapping");
    console.log("a = " + a);
    console.log("b = " + b);

}

// Que 7. Calculator Basics

{
    let num1: number = 120;
    let num2: number = 110;

    document.write("<h2>Que 7.</h2>");
    document.write("<h2>Calculator</h2>");

    document.write("Number 1 = " + num1 + "<br>");
    document.write("Number 2 = " + num2 + "<br><br>");

    let add: number = num1 + num2;
    let sub: number = num1 - num2;
    let mul: number = num1 * num2;
    let div: number = num1 / num2;
    let mod: number = num1 % num2;

    document.write("Addition = " + add + "<br>")
    document.write("subtraction = " + sub + "<br>")
    document.write("multiplication = " + mul + "<br>")
    document.write("division = " + div + "<br>")
    document.write("modulus = " + mod + "<br>")
}

// Que 8. Area of a Circle

console.log("<<<<==== Que 8. ====>>>>");

{
    let radius: number = 6;
    const PI: number = 3.14159;
    let area: number = PI * radius * radius;

    console.log("radius = " + radius);
    console.log("Area of Cricle = " + area);

}

// Que 9. Simple Interest

console.log("<<<<==== Que 9. ====>>>>");

{
    let pr: number = 1200;
    let r: number = 5;
    let y: number = 2;
    let si: number = (pr * r * y) / 100;

    console.log("Principal = " + pr);
    console.log("Rate = " + r);
    console.log("Years = " + y);
    console.log("Simple Interest = " + si);
}

// Que 10. Temperature Converter

{
    let cel: number = 12;
    let fah: number = (cel * 9 / 5) + 32;

    alert("Temperature in Fahrenheit = " + fah);
}

// Que 11. Basic Restaurant Bill


{
    let item1: number = 120;
    let item2: number = 140;
    let item3: number = 160;
    let total: number = item1 + item2 + item3;
    let gst: number = total * 5 / 100;
    let fbill: number = total + gst;

    let bill = document.getElementById("bill");

    if (bill) {

        bill.innerHTML =
            "<h2>Restaurant Bill</h2>" +
            "Item 1 = " + item1 + "<br>" +
            "Item 2 = " + item2 + "<br>" +
            "Item 3 = " + item3 + "<br><br>" +
            "Total = " + total + "<br>" +
            "GST = " + gst + "<br>" +
            "Final Bill = " + fbill;

    }
}

// Que 12. Discount Calculation

console.log("<<<<==== Que 12. ====>>>>");

{
    let pr: number = 1200;
    let dis: number = pr * 15 / 100;
    let fpr: number = pr - dis;

    console.log("Original Price = " + pr);
    console.log("Discount = " + dis);
    console.log("Final Price = " + fpr);

}

// Que 13. Employee Salary (Simple)

console.log("<<<<==== Que 13. ====>>>>");

{
    let basicSalary: number = 12000;
    let hra: number = basicSalary * 10 / 100;
    let da: number = basicSalary * 5 / 100;
    let grossSalary: number = basicSalary + hra + da;

    console.log("Basic Salary = " + basicSalary);
    console.log("HRA = " + hra);
    console.log("DA = " + da);
    console.log("Gross Salary = " + grossSalary);
}

// Que 14. Employee Salary (With Deductions)

console.log("<<<<==== Que 14. ====>>>>");

{
    let basicSalary: number = 10000;
    let hra: number = basicSalary * 10 / 100;
    let da: number = basicSalary * 5 / 100;
    let grossSalary: number = basicSalary + hra + da;
    let pf: number = basicSalary * 12 / 10;
    let netSalary: number = grossSalary - pf;

    console.log("Basic Salary = " + basicSalary);
    console.log("Gross Salary = " + grossSalary);
    console.log("PF = " + pf);
    console.log("Net Salary = " + netSalary);
}

// Que 15. Days Converter

console.log("<<<<==== Que 15. ====>>>>");

{
    let tDays = 423;
    let years = tDays / 365;
    let months = (tDays % 365) / 30;
    let rDays = (tDays % 365) % 30;

    console.log("Years = " + years);
    console.log("Months = " + months);
    console.log("Remaining Days = " + rDays);

}

// Que 16. Type Conversion (String to Number)

console.log("<<<<==== Que 16. ====>>>>");

{
    let num1: string = "12";
    let num2: string = "20";
    let number1: number = Number(num1);
    let number2: number = Number(num2);
    let ans: number = number1 + number2;

    console.log("Answer = " + ans);
}

// Que 17. Even or Odd

console.log("<<<<==== Que 17. ====>>>>");

{
    let number: number = 15;
    let result: boolean = number % 2 == 0;

    console.log("Number = " + number);
    console.log("Even = " + result);
}

// Que 18. Maximum of Two

console.log("<<<<==== Que 18. ====>>>>");

{
    let num1: number = 15;
    let num2: number = 12;
    let max: number = num1 > num2 ? num1 : num2;

    console.log("Maximum = " + max);
}

// Que 19. Student Grade Logic

console.log("<<<<==== Que 19. ====>>>>");

{
    let sub1: number = 70;
    let sub2: number = 90;
    let sub3: number = 80;
    let total: number = sub1 + sub2 + sub3;
    let per: number = total / 3;
    let result: boolean = per > 75;

    console.log("Total = " + total);
    console.log("Percentage = " + per);
    console.log("Result = " + result);
}

// Que 20. Leap Year Checker

console.log("<<<<==== Que 20. ====>>>>");

{
    let year: number = 2026;
    let leapYear: number =

        console.log("Year = " + year);
    console.log("Leap Year = " + leapYear);

}

