const expression = document.getElementById("expression");
const result = document.getElementById("result");
const buttons = document.querySelectorAll("button");
let ans = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;

    if (val === "clear") {
      expression.textContent = "";
      result.textContent = "";

    } 

    else if (val === "del") {
      expression.textContent = expression.textContent.slice(0, -1);

    } 
    
    else if (val === "ENTER") {
      try {
        let exp = expression.textContent.replace(/x/g, "*").replace(/÷/g, "/");
        const res = eval(exp);
        result.textContent = res;
        ans = res;
      } catch {
        result.textContent = "Error";
      }
    }
    
    else if (val === "ans") {
      expression.textContent += ans;
    }
    
    else if (val === "√") {
      expression.textContent += "Math.sqrt(";
    }
    
    else {
      expression.textContent += val;
    }
  });
});
