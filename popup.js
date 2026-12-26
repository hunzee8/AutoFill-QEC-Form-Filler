
// Made by Hunzla Arshad
// Contact Me:
//		hunzlaarshad82@gmail.com
//		231356@students.au.edu.pk

document.getElementById("courseEvaluation").addEventListener("click", () => {
  const grade = document.querySelector('input[name="grade"]:checked').value;
  sendMessageToContentScript("CourseEvaluation", grade);
});

document.getElementById("teacherEvaluation").addEventListener("click", () => {
  const grade = document.querySelector('input[name="grade"]:checked').value;
  sendMessageToContentScript("TeacherEvaluation", grade);
});

document.getElementById("onlineLearningEvaluation").addEventListener("click", () => {
  const grade = document.querySelector('input[name="grade"]:checked').value;
  sendMessageToContentScript("OnlineLearningEvaluation", grade);
});

function sendMessageToContentScript(action, grade) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      args: [action, grade],
      func: injectEvaluationScript,
    });
  });
}

function injectEvaluationScript(action, grade) {
  const option = parseInt(grade);
  if (action === "CourseEvaluation") {
    CourseEvaluation(option);
  } else if (action === "TeacherEvaluation") {
    TeacherEvaluation(option);
  } else if (action === "OnlineLearningEvaluation") {
    OnlineLearningEvaluation(option);
  }

  function CourseEvaluation(option) {
    const baseOpts = document.querySelector("#ctl00_ContentPlaceHolder2_cmb_courses");
    if (baseOpts.length === 1) {
      console.log("Completed. Returning to home..");
      document.querySelector("#ctl00_ContentPlaceHolder2_linkBack").click();
      return;
    }
    baseOpts.options[1].selected = true;
    const selector = "#ctl00_ContentPlaceHolder2_q{VAR}_{OPTION}";
    for (let i = 1; i <= 8; i++) {
      const curr = selector.replace("{VAR}", i).replace("{OPTION}", option);
      document.querySelector(curr).click();
    }
    // Open-ended answers: required, 100 characters maximum
    document.querySelector("#ctl00_ContentPlaceHolder2_q9").value = "The lectures and practical examples made the topics easy to understand.";
    document.querySelector("#ctl00_ContentPlaceHolder2_q10").value = "More practical examples and practice exercises would be helpful.";
    document.querySelector("#ctl00_ContentPlaceHolder2_q11").value = option <= 2 ? "Maybe" : "No";
    document.querySelector("#ctl00_ContentPlaceHolder2_btnSave").click();
  }

  async function TeacherEvaluation(option) {
    // Look elements up again each time: the page replaces them when it updates
    const get = (id) => document.querySelector("#ctl00_ContentPlaceHolder2_" + id);
    const teacher = get("ddlTeacher");
    // Only the "---Select---" placeholder left
    if (teacher.length <= 1) {
      console.log("Completed. Returning to home..");
      get("linkBack").click();
      return;
    }
    // The course option has the same value as the selected teacher
    const courseLoaded = () =>
      get("ddlTeacher").selectedIndex > 0 &&
      Array.from(get("ddlCourse").options).some((o) => o.value === get("ddlTeacher").value);

    if (!courseLoaded()) {
      teacher.options[1].selected = true;
      // Runs the dropdown's own onchange, which updates part of the page without reloading it
      teacher.dispatchEvent(new Event("change", { bubbles: true }));
      for (let tries = 0; tries < 60 && !courseLoaded(); tries++) {
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
      if (!courseLoaded()) {
        alert("The course did not load. Refresh the page and try again.");
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    get("ddlCourse").value = get("ddlTeacher").value;

    const selector = "#ctl00_ContentPlaceHolder2_q{VAR}_{OPTION}";
    for (let i = 1; i <= 13; i++) {
      const curr = selector.replace("{VAR}", i).replace("{OPTION}", option);
      document.querySelector(curr).click();
    }
    // Open-ended answers: required, 100 characters maximum
    document.querySelector("#ctl00_ContentPlaceHolder2_q14").value = "Explains concepts clearly and is well prepared for class.";
    document.querySelector("#ctl00_ContentPlaceHolder2_q15").value = "Could include more real-world examples and class discussion.";
    document.querySelector("#ctl00_ContentPlaceHolder2_q16").value = option <= 2 ? "Maybe" : "No";
    document.querySelector("#ctl00_ContentPlaceHolder2_btnSave").click();
  }

  function OnlineLearningEvaluation(option) {
    const InstructorMessage = "Very Good Teacher";
    const subject = document.querySelector("#ctl00_ContentPlaceHolder1_cmb_courses");
    if (subject.length <= 1) {
      console.log("Completed. Returning to home..");
      document.querySelector("#ctl00_ContentPlaceHolder1_linkBack").click();
      return;
    }
    subject.options[1].selected = true;
    setTimeout(() => __doPostBack('ctl00$ContentPlaceHolder1$cmb_courses', ''), 0);
    const selector = "#ctl00_ContentPlaceHolder1_q{VAR}_{OPTION}";
    for (let i = 1; i <= 15; i++) {
      const curr = selector.replace("{VAR}", i).replace("{OPTION}", option);
      document.querySelector(curr).click();
    }
    document.querySelector("#ctl00_ContentPlaceHolder1_q20").textContent = InstructorMessage;
    document.querySelector("#ctl00_ContentPlaceHolder1_btnSave").click();
  }
}
