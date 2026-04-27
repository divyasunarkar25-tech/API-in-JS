const askbtn = document.getElementById("ask");
const summarizeBtn = document.getElementById("summarize");
const ideaBtn = document.getElementById("Idea");
const definitionBtn = document.getElementById("definition");
const sendBtn = document.getElementById("send");
const userInput = document.getElementById("userinput");
const responseBox = document.getElementById("response");

const config = {
  apiKey:"AIzaSyCAVsAaoeP0hkVIpbCLQT4RHkPqw9FxA0s",
  apiEndpoint:
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
};

let currentMode = "ask";
const buttons = [askbtn, summarizeBtn, ideaBtn, definitionBtn];

// ++++ Button events
askbtn.addEventListener("click", () => {
  currentMode = "ask";
  setActiveButton(askbtn);
});
summarizeBtn.addEventListener("click", () => {
  currentMode = "summarize";
  setActiveButton(summarizeBtn);
});
ideaBtn.addEventListener("click", () => {
  currentMode = "idea";
  setActiveButton(ideaBtn);
});
definitionBtn.addEventListener("click", () => {
  currentMode = "definition";
  setActiveButton(definitionBtn);
});

//  Active button+++
function setActiveButton(clickedBtn) {
  buttons.forEach(btn => btn.classList.remove("active"));
  clickedBtn.classList.add("active");
}

// ++++Send only here
sendBtn.addEventListener("click", () => handlePrompt(currentMode));

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handlePrompt(currentMode);
  }
});

//+++++Main function++++++
function handlePrompt(type) {
  const text = userInput.value.trim();

  if (!text) {
    appendMessage("ai", "Please write something first.");
    return;
  }

  appendMessage("user", text);

  let prompt = text;

  if (type === "summarize") {
    prompt = `Summarize this clearly: ${text}`;
  } else if (type === "definition") {
    prompt = `Define in  one line : ${text}`;
  } else if (type === "idea") {
    prompt = `Give 2 creative idea about: ${text}`;
  }

  userInput.value = "";
  appendMessage("ai", "Thinking...");
  fetchAnswer(prompt);
}

// +++++ UI functions++++++
function appendMessage(role, text) {
  const message = document.createElement("div");
  message.className = `chat-message ${role}`;
  message.textContent = text;
  responseBox.appendChild(message);
  responseBox.scrollTop = responseBox.scrollHeight;
}

// +++++ API Call+ request part++++++++++
async function fetchAnswer(prompt) {
  try {
    const response = await fetch(`${config.apiEndpoint}?key=${config.apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{parts: [{ text: prompt }],
          },
        ],
      }),
    });

    console.log(response);

    // +++++++++++ error handling + response++++++++++
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    console.log("API Response:", data); 


    let answer = "No response received.";
    let result=data.candidates[0].content.parts[0].text
    answer=result;
  
    replaceLastAiMessage(answer);

  } catch (error) {
    console.error("Error:", error);
    replaceLastAiMessage("! Error fetching response. Check API key or network.");
  }
}

// +++++++replace massage function +++++
function replaceLastAiMessage(text) {
  const messages = responseBox.querySelectorAll(".chat-message.ai");
  const last = messages[messages.length - 1];

  if (last) {
    last.textContent = text;
  } else {
    appendMessage("ai", text);
  }

  responseBox.scrollTop = responseBox.scrollHeight;
}
// +++ Default active button+++++
setActiveButton(askbtn);