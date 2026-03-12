
const editor = document.getElementById("editor");

const ws = new WebSocket(`ws://${location.host}`);

ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === "init") {
        editor.value = data.content;
    }

    if (data.type === "update") {
        editor.value = data.content;
    }
};

editor.addEventListener("input", () => {
    ws.send(JSON.stringify({
        type: "edit",
        content: editor.value
    }));
});
