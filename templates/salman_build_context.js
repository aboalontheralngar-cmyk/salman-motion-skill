/* Include once in a standalone ES3 script. Create one context per build. */
function createSalmanBuildContext() {
    var sources = {}, timings = [];
    return {
        source: function (key, create) {
            var id = "source:" + key;
            if (!sources.hasOwnProperty(id)) sources[id] = create();
            return sources[id];
        },
        phase: function (name, build) {
            var start = new Date().getTime();
            try { return build(); }
            finally { timings.push(name + ": " + (new Date().getTime() - start) + " ms"); }
        },
        timings: timings
    };
}

/* Use on a new AV layer whose source is a comp or movie. Times are seconds. */
function holdSalmanFrame(layer, sourceTime, begin, end) {
    if (!layer.canSetTimeRemapEnabled || end <= begin ||
        sourceTime < 0 || sourceTime >= layer.source.duration) {
        throw Error("Invalid freeze interval or source for " + layer.name);
    }
    layer.startTime = begin;
    layer.timeRemapEnabled = true;
    var remap = layer.property("ADBE Time Remapping");
    for (var key = 1; key <= remap.numKeys; key++) {
        remap.setValueAtKey(key, sourceTime);
    }
    layer.inPoint = begin;
    layer.outPoint = end;
    if (layer.hasAudio) layer.audioEnabled = false;
}
