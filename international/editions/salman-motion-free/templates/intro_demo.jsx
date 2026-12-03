/* Salman Motion Free: original editable introduction, ES3 syntax.
   Run manually in After Effects. No imports, saving, network or rendering. */
(function () {
    var appRef = app, comp = null, group = false;
    if (!appRef.project) { alert("Open a project first."); return; }
    var portrait = confirm("Build portrait (1080 x 1920)? Cancel selects landscape.");
    var arabic = confirm("Use Arabic captions? Cancel selects English.");
    if (!confirm("Create one new editable 12-second composition in the current project?")) return;
    var w = portrait ? 1080 : 1920, h = portrait ? 1920 : 1080;
    var size = Math.min(w, h), dark = [0.035, 0.067, 0.11], mint = [0.31, 0.87, 0.72];
    function prop(layer, name) { return layer.property("ADBE Transform Group").property(name); }
    function reveal(layer, x, y, t, duration) {
        layer.inPoint = t; layer.outPoint = t + duration;
        var pos = prop(layer, "ADBE Position"), opacity = prop(layer, "ADBE Opacity");
        var intro = Math.min(0.35, duration / 4), outro = Math.min(0.25, duration / 4);
        pos.setValueAtTime(t, [x, y + size * 0.035]);
        pos.setValueAtTime(t + intro, [x, y]);
        opacity.setValueAtTime(t, 0); opacity.setValueAtTime(t + intro, 100);
        opacity.setValueAtTime(t + duration - outro, 100); opacity.setValueAtTime(t + duration, 0);
    }
    function textLayer(label, caption, t, duration) {
        var layer = comp.layers.addText(caption), source = layer.property("ADBE Text Properties").property("ADBE Text Document");
        layer.name = label;
        var doc = source.value;
        doc.fontSize = Math.round(size * 0.065); doc.fillColor = [0.95, 0.97, 1];
        doc.applyFill = true; doc.applyStroke = false; doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        source.setValue(doc);
        var bounds = layer.sourceRectAtTime(0, false);
        prop(layer, "ADBE Anchor Point").setValue([bounds.left + bounds.width / 2, bounds.top + bounds.height / 2]);
        if (bounds.width > w * 0.82 && bounds.width > 0) {
            var s = 100 * w * 0.82 / bounds.width;
            prop(layer, "ADBE Scale").setValue([s, s]);
        }
        reveal(layer, w / 2, h * 0.62, t, duration);
    }
    function circle(label, t, duration, scale) {
        var layer = comp.layers.addShape(); layer.name = label;
        var root = layer.property("ADBE Root Vectors Group");
        var ellipse = root.addProperty("ADBE Vector Shape - Ellipse");
        ellipse.property("ADBE Vector Ellipse Size").setValue([size * scale, size * scale]);
        var fill = root.addProperty("ADBE Vector Graphic - Fill");
        fill.property("ADBE Vector Fill Color").setValue(mint.concat([1]));
        prop(layer, "ADBE Anchor Point").setValue([0, 0]);
        reveal(layer, w / 2, h * 0.35, t, duration);
    }
    function background() {
        var layer = comp.layers.addShape(); layer.name = "Background";
        var root = layer.property("ADBE Root Vectors Group");
        var rect = root.addProperty("ADBE Vector Shape - Rect");
        rect.property("ADBE Vector Rect Size").setValue([w, h]);
        var fill = root.addProperty("ADBE Vector Graphic - Fill");
        fill.property("ADBE Vector Fill Color").setValue(dark.concat([1]));
        prop(layer, "ADBE Anchor Point").setValue([0, 0]);
        prop(layer, "ADBE Position").setValue([w / 2, h / 2]);
        layer.inPoint = 0; layer.outPoint = 12;
    }
    try {
        appRef.beginUndoGroup("Salman Motion Free Demo"); group = true;
        comp = appRef.project.items.addComp("Salman Motion Free - Demo", w, h, 1, 12, 30);
        comp.bgColor = dark; background();
        circle("01 - Focus", 0, 3, 0.16);
        textLayer("01 - Editable title", arabic ? "ابدأ بحكاية" : "Start with a story", 0, 3);
        circle("02 - Motion", 3, 4, 0.23);
        textLayer("02 - Editable title", arabic ? "صمّم بوعي" : "Design with intention", 3, 4);
        circle("03 - Clarity", 7, 3, 0.12);
        textLayer("03 - Editable title", arabic ? "حرّك بوضوح" : "Move with clarity", 7, 3);
        circle("04 - Mark", 10, 2, 0.18);
        textLayer("04 - Editable title", arabic ? "سلمان للموشن" : "SALMAN MOTION", 10, 2);
    } catch (err) {
        alert("Demo creation stopped. Review the partial composition or Undo the grouped changes. " + err.toString());
    } finally {
        if (group) appRef.endUndoGroup();
    }
})();
