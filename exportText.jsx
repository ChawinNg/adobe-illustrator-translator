if (typeof JSON === "undefined") {
    JSON = {};
    JSON.stringify = function (obj) {
        var t = typeof (obj);
        if (t !== "object" || obj === null) {
            if (t === "string") obj = '"' + obj.replace(/"/g, '\\"') + '"';
            return String(obj);
        } else {
            var n, v, json = [], arr = (obj && obj.constructor === Array);
            for (n in obj) {
                v = obj[n]; t = typeof (v);
                if (t === "string") v = '"' + v.replace(/"/g, '\\"') + '"';
                else if (t === "object" && v !== null) v = JSON.stringify(v);
                json.push((arr ? "" : '"' + n + '":') + String(v));
            }
            return (arr ? "[" : "{") + String(json) + (arr ? "]" : "}");
        }
    };
    JSON.parse = function (str) {
        return eval("(" + str + ")");
    };
}

function sanitizeText(str) {
    return str.replace(/[\u0000-\u001F\u007F]+/g, " ");
}

function main() {
    if (app.documents.length === 0) {
        alert("No document open!");
        return;
    }

    var doc = app.activeDocument;
    var textFrames = doc.textFrames;

    var data = [];
    for (var i = 0; i < textFrames.length; i++) {
        var frame = textFrames[i];
        data.push({
            id: i,
            text: sanitizeText(frame.contents)
        });

    }

    var file = new File("C:/Warmup/ai_text.json");
    file.encoding = "UTF-8";
    file.open("w");
    file.write(JSON.stringify(data));
    file.close();

    alert("Exported text to ai_text.json");
}

main();
