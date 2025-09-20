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

function main() {
    if (app.documents.length === 0) {
        alert("No document open!");
        return;
    }

    var doc = app.activeDocument;
    var textFrames = doc.textFrames;

    var file = new File("C:/Warmup/ai_text_translated.json");
    if (!file.exists) {
        alert("No translated JSON file found!");
        return;
    }

    file.open("r");
    var json = file.read();
    file.close();

    var data = JSON.parse(json);

    for (var i = 0; i < data.length; i++) {
        var frame = textFrames[data[i].id];
        if (frame) {
            frame.contents = data[i].translated;
        }
    }

    alert("Replaced all text with Thai translations!");
}

main();
