const studentDb = {
  "1": { name: "V. Deepa Prakash", className: "V Standard", marks: 486, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "2": { name: "E. Dharshan", className: "V Standard", marks: 472, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "3": { name: "R. Gowtham", className: "V Standard", marks: 460, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "4": { name: "B. Harish", className: "V Standard", marks: 444, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "5": { name: "P. Hemal Kumar", className: "V Standard", marks: 438, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "6": { name: "G. Jaganath", className: "V Standard", marks: 452, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "7": { name: "R. Jai", className: "V Standard", marks: 430, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "8": { name: "M. Jayendirakannan", className: "V Standard", marks: 421, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "9": { name: "R. Jagathratchagan", className: "V Standard", marks: 448, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "10": { name: "V. Jothi Prakash", className: "V Standard", marks: 455, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "11": { name: "S. Karthick", className: "V Standard", marks: 412, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "12": { name: "S. S Kavinesh", className: "V Standard", marks: 404, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "13": { name: "S. Kavinesh", className: "V Standard", marks: 418, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "14": { name: "B. Kiruthik", className: "V Standard", marks: 433, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "15": { name: "S. Lithesh Kannan", className: "V Standard", marks: 407, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "16": { name: "M. Lokesh", className: "V Standard", marks: 399, grade: "B2", status: "Pass", promotion: "VI Standard" },
  "17": { name: "S. Mithunan", className: "V Standard", marks: 446, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "18": { name: "T. Mohammed Jaseem", className: "V Standard", marks: 437, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "19": { name: "N. Mohammed Junaid", className: "V Standard", marks: 428, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "20": { name: "K. S Mohammed Shaheem", className: "V Standard", marks: 423, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "21": { name: "G. Mothish", className: "V Standard", marks: 419, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "22": { name: "S. Mukilarasan", className: "V Standard", marks: 435, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "23": { name: "M. Rishvanth", className: "V Standard", marks: 447, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "24": { name: "B. Sanjith", className: "V Standard", marks: 410, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "25": { name: "S. Saran", className: "V Standard", marks: 426, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "26": { name: "A. Tamilinbhan", className: "V Standard", marks: 439, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "27": { name: "C. Vishwa", className: "V Standard", marks: 431, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "28": { name: "G. Yuvan Shankar", className: "V Standard", marks: 445, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "29": { name: "P. Yashvanth Ram", className: "V Standard", marks: 458, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "30": { name: "S. Bavishya", className: "V Standard", marks: 463, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "31": { name: "A. Dhanusha", className: "V Standard", marks: 440, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "32": { name: "B. Divya Sri", className: "V Standard", marks: 468, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "33": { name: "M. Evangeline", className: "V Standard", marks: 452, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "34": { name: "R. Jai Ashwathy", className: "V Standard", marks: 434, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "35": { name: "M. Jayasri", className: "V Standard", marks: 441, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "36": { name: "P. Kaviyasri", className: "V Standard", marks: 456, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "37": { name: "M. Krishka", className: "V Standard", marks: 436, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "38": { name: "A. Prithisha", className: "V Standard", marks: 449, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "39": { name: "K. M Ramya Sri", className: "V Standard", marks: 442, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "40": { name: "U. Sakthi Sri", className: "V Standard", marks: 438, grade: "A2", status: "Pass", promotion: "VI Standard" },
  "41": { name: "R. Sasvitha", className: "V Standard", marks: 451, grade: "A1", status: "Pass", promotion: "VI Standard" },
  "42": { name: "S. Vegasri", className: "V Standard", marks: 429, grade: "B1", status: "Pass", promotion: "VI Standard" },
  "43": { name: "B. Yazhini", className: "V Standard", marks: 443, grade: "A2", status: "Pass", promotion: "VI Standard" }
};

const rollInput = document.getElementById("rollNumber");
const getResultBtn = document.getElementById("getResultBtn");
const resultCard = document.getElementById("resultCard");
const messageEl = document.getElementById("message");

const studentNameEl = document.getElementById("studentName");
const studentRollEl = document.getElementById("studentRoll");
const studentClassEl = document.getElementById("studentClass");
const studentGradeEl = document.getElementById("studentGrade");
const studentStatusEl = document.getElementById("studentStatus");
const studentPromotionEl = document.getElementById("studentPromotion");

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? "#fee2e2" : "#dcfce7";
}

function renderResult(roll, data) {
  studentNameEl.textContent = data.name;
  studentRollEl.textContent = roll;
  studentClassEl.textContent = data.className;
  studentGradeEl.textContent = data.grade;
  studentStatusEl.textContent = data.status;
  studentStatusEl.className = data.status === "Pass" ? "status-pass" : "status-fail";
  studentPromotionEl.textContent = `Promoted to ${data.promotion}`;
  resultCard.classList.remove("hidden");
}

function handleResultLookup() {
  const roll = rollInput.value.trim().toUpperCase();

  if (!roll) {
    showMessage("Please enter a roll number.", true);
    resultCard.classList.add("hidden");
    return;
  }

  const result = studentDb[roll];
  if (!result) {
    showMessage("Invalid Roll Number", true);
    resultCard.classList.add("hidden");
    return;
  }

  showMessage("Result fetched successfully.");
  renderResult(roll, result);
}

getResultBtn.addEventListener("click", handleResultLookup);
rollInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleResultLookup();
  }
});
