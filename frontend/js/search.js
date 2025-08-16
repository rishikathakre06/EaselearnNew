function searchText() {
    removeHighlights(); // purane highlights hataye

    let input = document.getElementById("searchInput").value.trim();
    if (input === "") return;

    let contentDiv = document.querySelector(".main-content");
    let textNodes = getTextNodes(contentDiv);

    textNodes.forEach(node => {
        let regex = new RegExp(input, "gi");
        let match = node.nodeValue.match(regex);
        if (match) {
            let span = document.createElement("span");
            span.innerHTML = node.nodeValue.replace(regex, `<span class='highlight'>$&</span>`);
            node.replaceWith(...span.childNodes);
        }
    });
}

// Text nodes nikalne ka helper
function getTextNodes(element) {
    let nodes = [];
    element.childNodes.forEach(node => {
        if (node.nodeType === 3) { // text node
            nodes.push(node);
        } else if (node.nodeType === 1) { // element
            nodes = nodes.concat(getTextNodes(node));
        }
    });
    return nodes;
}

function removeHighlights() {
    document.querySelectorAll(".highlight").forEach(el => {
        el.replaceWith(el.textContent);
    });
}
