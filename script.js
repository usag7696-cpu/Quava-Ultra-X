const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

let memory = [];

window.onload = function () {
    loadChat();
    if (!localStorage.getItem("quava_monster")) {
        addMessage("مرحباً 👋 أنا Quava AI Ultra X 😈 اسألني أي شيء!", "ai");
    }
};

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", function(e){
    if(e.key === "Enter") sendMessage();
});

function sendMessage(){
    const text = input.value.trim();
    if(text === "") return;

    addMessage(text,"user");
    memory.push(text);
    if(memory.length > 15) memory.shift();

    input.value = "";

    setTimeout(()=>{
        const reply = smartResponse(text.toLowerCase());
        typeEffect(reply);
    },500);
}

function addMessage(text,type){
    const msg = document.createElement("div");
    msg.className = "message " + type;
    msg.innerHTML = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    saveChat();
}

function typeEffect(text){
    const msg = document.createElement("div");
    msg.className = "message ai";
    chatBox.appendChild(msg);

    let i=0;
    const speed=15;

    const typing = setInterval(()=>{
        msg.innerHTML += text.charAt(i);
        i++;
        chatBox.scrollTop = chatBox.scrollHeight;

        if(i >= text.length){
            clearInterval(typing);
            saveChat();
        }
    },speed);
}

function smartResponse(text){

    if(text.includes("اسمك"))
        return "أنا Quava AI Ultra X 🤖 أقوى نسخة حالياً.";

    if(text.includes("اسمي")){
        const name = text.replace("اسمي","").trim();
        localStorage.setItem("username",name);
        return "تشرفت يا "+name+" 😎 هفتكرك.";
    }

    if(text.includes("قولي اسمي")){
        const saved = localStorage.getItem("username");
        return saved ? "اسمك هو "+saved+" 🔥" : "لسه مقولتليش اسمك.";
    }

    if(text.includes("كود html"))
        return `<b>كود زر HTML:</b><br><br>&lt;button&gt;اضغط هنا&lt;/button&gt;`;

    if(text.includes("برمجة"))
        return "البرمجة هي كتابة تعليمات لتنفيذ مهام باستخدام الكمبيوتر.";

    if(text.includes("ذكاء اصطناعي"))
        return "الذكاء الاصطناعي هو قدرة الأنظمة على التعلم وتحليل البيانات واتخاذ قرارات ذكية.";

    return "🔥 نسخة Ultra X تعمل حالياً بدون إنترنت. يمكن تطويرها لاحقاً لنظام ذكاء حقيقي أقوى.";
}

function saveChat(){
    localStorage.setItem("quava_monster",chatBox.innerHTML);
}

function loadChat(){
    const saved = localStorage.getItem("quava_monster");
    if(saved) chatBox.innerHTML = saved;
}

function clearChat(){
    localStorage.removeItem("quava_monster");
    chatBox.innerHTML="";
}