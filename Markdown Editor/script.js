const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

editor.addEventListener("input", updatePreview);

function updatePreview() {
    let text = editor.value;

    // Headings
    text = text.replace(/^### (.*$)/gim, "<h3>$1</h3>");
    text = text.replace(/^## (.*$)/gim, "<h2>$1</h2>");
    text = text.replace(/^# (.*$)/gim, "<h1>$1</h1>");

    // Bold
    text = text.replace(/\*\*(.*?)\*\*/gim, "<b>$1</b>");

    // Italic
    text = text.replace(/\*(.*?)\*/gim, "<i>$1</i>");

    // Code block
    text = text.replace(/```([\s\S]*?)```/gim, "<pre><code>$1</code></pre>");

    // Inline code
    text = text.replace(/`(.*?)`/gim, "<code>$1</code>");

    // List
    text = text.replace(/^\- (.*$)/gim, "<li>$1</li>");
    text = text.replace(/(<li>.*<\/li>)/gim, "<ul>$1</ul>");

    // Line breaks
    text = text.replace(/\n$/gim, "<br>");

    preview.innerHTML = text;
}

// Toolbar Functions

function addHeading() {
    editor.value += "\n# Heading\n";
    updatePreview();
}

function addBold() {
    editor.value += "\n**Bold Text**\n";
    updatePreview();
}

function addItalic() {
    editor.value += "\n*Italic Text*\n";
    updatePreview();
}

function addList() {
    editor.value += "\n- List Item\n";
    updatePreview();
}

function addCode() {
    editor.value += "\n```\nYour Code Here\n```\n";
    updatePreview();
}
